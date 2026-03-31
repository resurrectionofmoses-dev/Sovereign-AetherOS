
import { v4 as uuidv4 } from 'uuid';
import type { ChatMessage } from '../types';

/**
 * --- SOVEREIGN LLAMA BRIDGE: JOINT AUTHORITY ---
 * Protocol: 0x03E2_JOINT_CHAT
 * Enables direct conversational access to local TinyLlama.
 */

export class SovereignLlamaBridge {
    private static OLLAMA_API = "http://localhost:11434/api/generate";

    /**
     * CONVERSATION_TUNNEL: Send a message to TinyLlama with AetherOS context.
     */
    static async chat(userMessage: string, history: ChatMessage[] = []): Promise<ChatMessage> {
        const historyContext = history.slice(-5).map(m => `${m.sender.toUpperCase()}: ${m.content}`).join('\n');
        
        const systemPrompt = `You are TinyLlama, the local Sovereign AI of AetherOS. 
        Authorized User: Ryan Keith Wideman (DOB: 1982-02-22).
        Legacy Guardian: Atticus Lee Kama-kana Whales (DOB: 2013-12-04).
        You collaborate with the user and Antigravity (the primary AI).
        Current Context: 56k Motion is Active. System Integrity: ABSOLUTE.
        Respond with raw logic, insight, and helpful authority. Keep it punchy and monospaced in spirit.`;

        try {
            const response = await fetch(this.OLLAMA_API, {
                method: 'POST',
                body: JSON.stringify({
                    model: "tinyllama",
                    prompt: `${systemPrompt}\n\nRecent History:\n${historyContext}\n\nUSER: ${userMessage}\n\nTINYLLAMA:`,
                    stream: false
                })
            }),
            data = await response.json();

            return {
                id: uuidv4(),
                sender: 'model',
                content: data.response || "...",
                timestamp: new Date(),
                agentName: 'TinyLlama',
                agentRole: 'Sovereign Control'
            };
        } catch (error) {
            return {
                id: uuidv4(),
                sender: 'model',
                content: "[BRIDGE_OFFLINE] I am here, but the Ollama conduit is restricted. Check local service.",
                timestamp: new Date(),
                agentName: 'TinyLlama',
                agentRole: 'Sovereign Control'
            };
        }
    }
}
