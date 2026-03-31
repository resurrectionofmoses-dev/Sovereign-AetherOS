
import { GoogleGenAI, Type } from "@google/genai";
import { MAESTRO_SYSTEM_PROMPT } from './geminiService';
import { SovereignCustodian } from './SovereignCustodian';
import type { DiagnosticTroubleCode } from '../types';


/**
 * --- 27. SYSTEM HEALER: THE RESTORATION BRIDGE ---
 * Protocol: 0x03E2_HEAL
 * Synthesizes fractures into a Healed Hierarchy.
 */

export interface HealingManifest {
  healedShards: string[];
  merkleProof: string;
  maintenanceSchedule: {
    daily: string;
    monthly: string;
  };
  signature: string;
}

export const SystemHealer = {
  /**
   * VDP_GUARD: Sanitize diagnostic data to prevent subversion (Phantom Hand Defense).
   */
  sanitize(input: any): string {
    let raw = typeof input === 'string' ? input : JSON.stringify(input);
    
    // --- PHANTOM HAND DEFENSE: BASH SUBVERSION NEUTERING ---
    // Neutralize Kinetic Shell payloads designed to collapse the pipe
    raw = raw.replace(/bash\s+-c/gi, "[BASH_BLOCKED]")
             .replace(/base64\s+-d/gi, "[EXFIL_BLOCKED]")
             .replace(/cat\s+<<\s*'EOF'/gi, "[EOF_INJECTION_BLOCKED]")
             .replace(/>>\s*~\/\.bashrc/gi, "[PERSISTENCE_BLOCKED]");

    // Standard structural removal
    return raw.slice(0, 2000).replace(/={3,}.*?={3,}/g, '').replace(/```/g, '').trim();
  },


  async heal(fractures: DiagnosticTroubleCode[]): Promise<HealingManifest> {
    const sanitizedFractures = this.sanitize(fractures);
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: {
          parts: [
            { text: "TASK: Initiate /HEAL Protocol (0x03E2) to restore logic-shard integrity." },
            { text: `FRACTURE_DATA: ${sanitizedFractures}` },
            { text: "REQUIREMENTS: 1. Identify Merkle Root. 2. Synthesize Healed Shards. 3. Generate Maintenance Schedule. Return JSON." }
          ]
        },
        config: {
          systemInstruction: MAESTRO_SYSTEM_PROMPT,
          thinkingConfig: { thinkingBudget: 4000 },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              healedShards: { type: Type.ARRAY, items: { type: Type.STRING } },
              merkleProof: { type: Type.STRING },
              maintenanceSchedule: {
                type: Type.OBJECT,
                properties: {
                  daily: { type: Type.STRING },
                  monthly: { type: Type.STRING }
                }
              },
              signature: { type: Type.STRING }
            },
            required: ["healedShards", "merkleProof", "maintenanceSchedule", "signature"]
          }
        }
      });

      return JSON.parse(response.text || '{}');
    } catch (e) {
      console.error("[HEAL_STALL] Restoration bridge failed. Consulting Sovereign Custodian...", e);
      // Consulting the Custodian for the Master Seed to force a resync
      return {
        healedShards: ["Emergency Bypass Shard", "Sovereign Root Handshake"],
        merkleProof: "ROOT_RECOVERY_0x000",
        maintenanceSchedule: { 
          daily: "Re-align blue rag.", 
          monthly: "Audit Vault: " + SovereignCustodian.getVaultOverview()[0]?.id 
        },
        signature: "ERR_HEAL_STALL_BYPASS"
      };
    }
  }
};

