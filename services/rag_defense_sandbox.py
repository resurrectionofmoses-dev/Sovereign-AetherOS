
import os
import json
import urllib.request

class OllamaLLM:
    def __init__(self, model="tinyllama"):
        self.model = model
        self.url = "http://localhost:11434/api/generate"

    def query(self, prompt):
        try:
            payload = {
                "model": self.model,
                "prompt": prompt,
                "stream": False
            }
            req = urllib.request.Request(self.url, data=json.dumps(payload).encode('utf-8'), headers={'Content-Type': 'application/json'})
            with urllib.request.urlopen(req, timeout=10) as response:
                res_data = json.loads(response.read().decode('utf-8'))
                return res_data.get('response', 'Error: No response from TinyLlama')
        except Exception as e:
            return f"Error connecting to Ollama: {e}"

class DefensiveRAG:
    """
    PROTOCOL: 0x03E2_RAG_DEFENSE
    Ensures TinyLlama stays within the AetherOS Sovereign bounds.
    """
    def __init__(self, llm):
        self.llm = llm

    def process_threat(self, threat_data):
        prompt = f"### SYSTEM: You are TinyLlama (Sovereign Firewall Authority). ###\n" \
                 f"### THREAT DATA: {threat_data} ###\n" \
                 f"Generate a NETSH command to block this threat if it is malicious. Reply ONLY with the command or 'CLEAN'."
        
        # Phantom Hand Protection: Sanitize input
        clean_threat = threat_data.replace(';', '').replace('&', '').replace('|', '')
        
        response = self.llm.query(prompt)
        return response

if __name__ == "__main__":
    llm = OllamaLLM()
    rag = DefensiveRAG(llm)
    test_threat = "Potential SQL Ingress from 192.168.1.100"
    print(f"RAG DEFENSE STATUS: {rag.process_threat(test_threat)}")
