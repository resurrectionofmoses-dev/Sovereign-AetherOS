
import { GoogleGenAI } from "@google/genai";
import { estimateTokens } from '../utils';
import type { ScoredItem, SimpleSummary } from '../types';
import { MAESTRO_SYSTEM_PROMPT } from './geminiService';

export class Summarizer {
  constructor() {
  }

  /**
   * Sanitizes user input to prevent Delimiter Override and Cognitive Overload.
   */
  private sanitize(input: string, maxLength: number = 2000): string {
    if (!input) return "";
    // 1. Enforce length limits (Mitigates Cognitive Overload)
    let sanitized = input.slice(0, maxLength);
    // 2. Remove structural characters used to break formatting
    sanitized = sanitized.replace(/={3,}.*?={3,}/g, ''); // Removes '=== ANYTHING ==='
    sanitized = sanitized.replace(/```/g, '');             // Removes markdown blocks
    sanitized = sanitized.trim();
    if (sanitized.length < input.length) {
      console.warn("[VDP_GUARD] Input truncated or sanitized due to security policy.");
    }
    return sanitized;
  }

  /**
   * Converts thought to vector. 
   */
  public async embed(text: string): Promise<number[]> {
    // Create new GoogleGenAI instance right before making an API call
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    try {
      const response = await ai.models.embedContent({
        model: 'text-embedding-004',
        contents: [{ parts: [{ text: text }] }],
      });
      return Array.from(response.embeddings[0].values);
    } catch (e) {
      console.error("[AetherOS] Embedding conduction failed:", e);
      return new Array(768).fill(0); 
    }
  }

  public compressLevel1(text: string): string {
    if (!text) return "";
    const sentences = text.split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(s => s.length > 0);
    const seen = new Set<string>();
    const out: string[] = [];
    
    for (const s of sentences) {
      const key = s.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        out.push(s);
      }
    }
    return out.join(" ") + (out.length > 0 && !out[out.length-1].match(/[.!?]$/) ? "." : "");
  }

  public async compressLevel2(textInput: string): Promise<string> {
    const sanitizedInput = this.sanitize(textInput, 1500);
    // Create new GoogleGenAI instance right before making an API call
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: { 
          parts: [
            { text: "Summarize the following text into 4 concise lines while strictly preserving original intent. Do not output anything other than the summary." },
            { text: `CONTEXT_INPUT: ${sanitizedInput}` }
          ] 
        },
        config: {
          systemInstruction: MAESTRO_SYSTEM_PROMPT,
          maxOutputTokens: 120,
          thinkingConfig: { thinkingBudget: 60 }
        }
      });
      return response.text?.trim() || "";
    } catch (e) {
      return this.compressLevel1(textInput).slice(0, 500) + "... [STALLED]";
    }
  }

  public async compressLevel3(textInput: string): Promise<string> {
    const sanitizedInput = this.sanitize(textInput, 800);
    // Create new GoogleGenAI instance right before making an API call
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: { 
          parts: [
            { text: "Distill the following input into 1-2 lines capturing core intent and key facts only." },
            { text: `CORE_INPUT: ${sanitizedInput}` }
          ] 
        },
        config: {
          systemInstruction: MAESTRO_SYSTEM_PROMPT,
          maxOutputTokens: 60,
          thinkingConfig: { thinkingBudget: 30 }
        }
      });
      return response.text?.trim() || "";
    } catch (e) {
      return "[LEDGER_ERROR] Failed to distill logic shard.";
    }
  }

  public chooseLevel(availableTokens: number, originalTokens: number): number {
    if (availableTokens >= originalTokens) return 0;
    if (availableTokens >= originalTokens * 0.6) return 1;
    if (availableTokens >= originalTokens * 0.3) return 2;
    return 3;
  }

  public async compress(item: ScoredItem, targetLevel: number): Promise<SimpleSummary> {
    const original = item.raw_text;
    if (targetLevel === 0) {
      return { text: original, tokens: item.tokens, level: 0 };
    }

    let finalStr = "";
    if (targetLevel === 1) {
      finalStr = this.compressLevel1(original);
    } else if (targetLevel === 2) {
      finalStr = await this.compressLevel2(original);
    } else {
      finalStr = await this.compressLevel3(original);
    }

    return { text: finalStr, tokens: estimateTokens(finalStr), level: targetLevel };
  }
}
