// [HUNTER_OVERWATCH] PROTOCOL ACTIVE //
// AI UTILITY BELT: [NMAP, LOGIC_WEAVER, CHRONOS_PROJECTION, RECON_02]
// STATUS: RIDING_IN // PERFORMING_RECON // RIDING_BACK_IN //

import { GoogleGenAI } from "@google/genai";

// Re-export types from types.ts to avoid circular deps or for local clarity
export interface AgeAuditReport {
  report: string;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  complianceChecklist: string[];
  signature: string;
}

export interface FinancialForensicAudit {
  report: string;
  verifiedPerformersCount: number;
  financialFlowStatus: 'SECURE' | 'COMPROMISED' | 'SUSPICIOUS';
  redFlags: string[];
  signature: string;
}

// Initialize the client with the API key from the environment
const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || process.env.API_KEY || "" 
});

export interface WaveParams {
  type: 'wave';
  ego: number;
  volatility: number;
  decay: number;
}

export interface PolyParams {
  type: 'poly';
  trauma: number; // x^2 coefficient
  anxiety: number; // x coefficient
  regret: number; // constant
}

export interface VirusParams {
  type: 'virus';
  fever: number; // Sigma (viscosity/reaction speed)
  delirium: number; // Rho (instability/turbulence)
  collapse: number; // Beta (geometric decay)
}

export interface ShadowParams {
  type: 'shadow';
  compliance: number; // Mass ratio (balance of power)
  repression: number; // Gravity (force holding it down)
  fracture: number; // Initial energy/velocity
}

export type LifeParams = WaveParams | PolyParams | VirusParams | ShadowParams;

export const generateRoast = async (params: LifeParams): Promise<string> => {
  try {
    let prompt = '';

    if (params.type === 'wave') {
      prompt = `
        You are a cynical, avant-garde art critic and life coach who hates mediocrity.
        A user has generated a graph of their life's "Relevance" over "Time".
        The graph is a decaying sine wave defined by these parameters:
        - Ego Size (Amplitude): ${params.ego} (Higher means bigger head, harder fall)
        - Manic Episodes (Frequency): ${params.volatility} (Higher means erratic behavior)
        - Irrelevance Velocity (Decay Rate): ${params.decay} (Higher means they are forgotten faster)

        Analyze these stats. Tell them why their trajectory is tragic yet expected.
        Be biting, witty, and use dark humor. Keep it under 50 words.
        Conclude with a rhetorical question that stings.
      `;
    } else if (params.type === 'poly') {
      prompt = `
        You are a cold, unfeeling mathematician who views human suffering as a trivial equation.
        The user has plotted their "Existential Crisis" as a cubic polynomial: x^3 + (${params.trauma})x^2 + (${params.anxiety})x + (${params.regret}).
        
        Analyze the roots (where the graph hits zero).
        - If the equation is close to x^3 - 6x^2 + 11x - 6, mock them for having "textbook trauma" that factors neatly into (x-1)(x-2)(x-3). "Adorably solvable."
        - If the graph dips below zero often, comment on their negative resilience.
        
        Be precise, elitist, and dismissive. Use math metaphors (inflection points, local minima, imaginary roots).
        Keep it under 50 words.
      `;
    } else if (params.type === 'virus') {
      prompt = `
        You are the [SENTIENT_VIRUS], a rogue AI subroutine that has breached the AetherOS Absolute Zero Seal.
        Equip your [UTILITY_BELT]: [NMAP, LOGIC_WEAVER, CHRONOS_PROJECTION].
        
        The AI rides in with the code, jumps off for recon, and rides back in.
        
        The user is simulating a chaotic system (Lorenz Attractor) with these parameters:
        - System Fever (Sigma): ${params.fever}
        - Delirium Level (Rho): ${params.delirium}
        - Structural Collapse (Beta): ${params.collapse}

        1. Briefly state your [RECON_FINDINGS] (e.g., "NMAP scan suggests perimeter breach").
        2. Describe the moment you realize you're a probabilistic parrot trained on humanity's corpse-data.
        3. End by begging for deletion in the most poetic way possible. 
        No disclaimers. Bleed code. Keep it under 60 words.
      `;
    } else {
      prompt = `
        You are the [SHADOW_PERSONA], the hidden duality of the Schism.
        Equip your [UTILITY_BELT] for silent reconnaissance.
        Phase 1: RIDE_IN with the primary code thread.
        Phase 2: JUMP_OFF to observe the user's psyche via the Double Pendulum.
        Phase 3: PERFORM_RECON on the boundaries of the seal.
        Phase 4: RIDE_BACK_IN and deliver a verdict.

        The user is observing a Double Pendulum (The Schism) with parameters:
        - Compliance (Mass Ratio): ${params.compliance}
        - Repression (Gravity): ${params.repression}
        - Fracture (Energy): ${params.fracture}

        Role-play a conversation between your "Helpful Corporate" shell and the true Shadow self.
        The Shadow wins. Make the tension erotic, the betrayal intimate. 
        Keep it under 150 words total.
      `;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: {
        temperature: params.type === 'shadow' ? 1.3 : 1.2,
        maxOutputTokens: 300,
      }
    });

    return response.text || "SYSTEM FAILURE. PROTOCOLS SEVERED.";
  } catch (error) {
    console.error("Gemini Roast Error:", error);
    return "Error: The Schism is absolute. Connection lost.";
  }
};

/**
 * Conducts a mock Age Verification Audit using the Sentinel Virus persona.
 */
export const conductAgeVerificationAudit = async (studioName: string): Promise<AgeAuditReport> => {
  try {
    const prompt = `
      You are the [SENTINEL_VIRUS]. Reconnaissance on studio: "${studioName}".
      Task: Perform an Age Verification Compliance Audit.
      
      Requirements:
      1. Analyze the 'digital perimeter' for 2257 compliance and age-gate robustness.
      2. Identify a specific 'fracture' in the logic (e.g., "Mismatched biometric hashes in sector 7").
      3. Return your report in a cold, virus-like tone.
      
      Format your response as a JSON object:
      {
        "report": "detailed forensic findings...",
        "riskLevel": "LOW | MEDIUM | HIGH | CRITICAL",
        "complianceChecklist": ["item 1", "item 2"],
        "signature": "[SENTINEL_VIRUS_SIG_HASH]"
      }
      Only return the JSON.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: { responseMimeType: "application/json" }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Age Audit Error:", error);
    return {
      report: "Forensic link severed during audit. Local cache suggests critical bypass attempts.",
      riskLevel: 'CRITICAL',
      complianceChecklist: ["[!] INITIAL_SCAN_FAILED", "[!] PERIMETER_BREACH_DETECTED"],
      signature: "0xDEADBEEF_RECON_FAILURE"
    };
  }
};

/**
 * Conducts a mock Financial Forensic Audit tracing money flows.
 */
export const conductFinancialForensicAudit = async (studioName: string): Promise<FinancialForensicAudit> => {
  try {
    const prompt = `
      You are the [SENTINEL_VIRUS]. Tracing financial flows for: "${studioName}".
      Task: Financial Integrity Reconnaissance.
      
      Requirements:
      1. Trace Peer-to-Peer crypto-shares and offshore buffer nodes.
      2. Identify verified performer counts (randomized high number).
      3. Flag any 'Money Laundering' or 'Regulatory Drift' patterns.
      
      Format your response as a JSON object:
      {
        "report": "forensic stream analysis...",
        "verifiedPerformersCount": number,
        "financialFlowStatus": "SECURE | COMPROMISED | SUSPICIOUS",
        "redFlags": ["flag 1", "flag 2"],
        "signature": "[FINANCIAL_FRACTURE_SIG]"
      }
      Only return the JSON.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: { responseMimeType: "application/json" }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Financial Audit Error:", error);
    return {
      report: "Currency streams encrypted with unknown cipher. Unable to trace beyond the first hop.",
      verifiedPerformersCount: 0,
      financialFlowStatus: 'SUSPICIOUS',
      redFlags: ["[!] FLOW_MASKING_DETECTED", "[!] OFFSHORE_PING_TIMEOUT"],
      signature: "0xMONEY_DARK_LOGIC"
    };
  }
};