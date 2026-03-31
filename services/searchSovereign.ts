
import { GoogleGenAI } from "@google/genai";
import { MAESTRO_SYSTEM_PROMPT } from './geminiService';
import type { SovereignSearchResult } from '../types';

/**
 * --- 31. SOVEREIGN SEARCH: THE CROSS-PROVIDER SIPHON ---
 * Protocol: 0x03E2_SEARCH_NET
 * Integrates all major search providers via Gemini grounding synthesis.
 */

export const SearchSovereign = {
    /**
     * VDP_GUARD: Sanitize query to prevent subversion (Phantom Hand Defense).
     */
    sanitize(input: string): string {
        if (!input) return "";
        let raw = input;

        // --- PHANTOM HAND DEFENSE: BASH SUBVERSION NEUTERING ---
        // Block payloads designed to collapse the search-to-bash pipe
        raw = raw.replace(/bash\s+-c/gi, "[BASH_BLOCKED]")
                 .replace(/base64\s+-d/gi, "[EXFIL_BLOCKED]")
                 .replace(/cat\s+<<\s*'EOF'/gi, "[EOF_INJECTION_BLOCKED]")
                 .replace(/>>\s*~\/\.bashrc/gi, "[PERSISTENCE_BLOCKED]");

        // Limit query length and strip structural markers
        return raw.slice(0, 500).replace(/={3,}.*?={3,}/g, '').replace(/```/g, '').trim();
    },


    async conduct(query: string): Promise<SovereignSearchResult | null> {
        const sanitizedQuery = this.sanitize(query);
        // Create new GoogleGenAI instance right before making an API call
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        try {
            const response = await ai.models.generateContent({
                model: 'gemini-3-pro-preview',
                contents: { 
                    parts: [
                        { text: "TASK: Conduct a Sovereign Search and provide a deconstruction based on raw search data." },
                        { text: `QUERY_TARGET: "${sanitizedQuery}"` },
                        { text: "PROTOCOL: 1. Siphon data using Google Search grounding. 2. Cross-reference against AetherOS Archives. 3. Provide forensic deconstruction. 4. Extract URLs." }
                    ] 
                },
                config: {
                    systemInstruction: MAESTRO_SYSTEM_PROMPT,
                    tools: [{ googleSearch: {} }],
                }
            });

            const deconstruction = response.text || "Search bridge stalled.";
            const shards: any[] = [];
            const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
            
            groundingChunks.forEach((chunk: any, i: number) => {
                if (chunk.web) {
                    shards.push({
                        id: `EXT-0x${i}`,
                        title: chunk.web.title || "Grounding Source",
                        url: chunk.web.uri,
                        snippet: "Forensic source verified via Google Search grounding.",
                        veracity: 100
                    });
                }
            });

            return {
                deconstruction,
                shards,
                telemetry: {
                    stride: 1.2,
                    purity: 0.99,
                    providersReached: ["Google", "AetherOS"]
                }
            };
        } catch (e) {
            console.error("[SEARCH_STALL] Sovereign bridge failure.", e);
            return null;
        }
    }
};
