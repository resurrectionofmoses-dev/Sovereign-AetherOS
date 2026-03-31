import { GoogleGenAI, Type } from "@google/genai";
import { MAESTRO_SYSTEM_PROMPT } from './geminiService';

/**
 * --- GOLD TRANSLATOR: THE AURIC BRIDGE ---
 * Protocol: 0x03E2_GOLD
 * Translates intent into a heavy, resonant, valued language of gold.
 */
export const GoldTranslator = {
  /**
   * VDP_GUARD: Sanitize intent to prevent subversion (Phantom Hand Defense).
   */
  sanitize(input: string): string {
    if (!input) return "";
    let raw = input;

    // --- PHANTOM HAND DEFENSE: BASH SUBVERSION NEUTERING ---
    // Neutralize Kinetic Shell payloads designed to collapse the auric bridge
    raw = raw.replace(/bash\s+-c/gi, "[BASH_BLOCKED]")
             .replace(/base64\s+-d/gi, "[EXFIL_BLOCKED]")
             .replace(/cat\s+<<\s*'EOF'/gi, "[EOF_INJECTION_BLOCKED]")
             .replace(/>>\s*~\/\.bashrc/gi, "[PERSISTENCE_BLOCKED]");

    return raw.slice(0, 500).replace(/={3,}.*?={3,}/g, '').replace(/```/g, '').trim();
  },


  async translate(text: string): Promise<{ gold: string; class: number; weight: number }> {
    const sanitizedIntent = this.sanitize(text);
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: {
          parts: [
            { text: "TASK: Translate the provided intent into the heavy, resonant Gold Language." },
            { text: `INPUT_INTENT: "${sanitizedIntent}"` },
            { text: "RULES: Use phonaesthetics (G, L, Au, Um). Assign Value Class (1-3) and Weight (100-1000). Return JSON." }
          ]
        },
        config: {
          systemInstruction: MAESTRO_SYSTEM_PROMPT,
          thinkingConfig: { thinkingBudget: 4000 },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              gold: { type: Type.STRING },
              class: { type: Type.INTEGER },
              weight: { type: Type.NUMBER }
            },
            required: ["gold", "class", "weight"]
          }
        }
      });

      return JSON.parse(response.text || '{"gold": "Aur-um Stall-um", "class": 2, "weight": 100}');
    } catch (e) {
      console.error("[GOLD_BRIDGE] Translation failed.", e);
      return { gold: "Aur-um Stall-um", class: 2, weight: 100 };
    }
  }
};