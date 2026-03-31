import React, { useState, useEffect } from 'react';
import { 
    ActivityIcon, 
    ShieldIcon, 
    ZapIcon, 
    TerminalIcon, 
    UserIcon,
    CpuIcon,
    CpuIcon as ConjunctionIcon,
    FireIcon,
    GlobeIcon,
    LockIcon,
    SearchIcon
} from './icons';
import type { LabComponentProps } from '../types';
import { linkStabilizer } from '../services/LinkStabilizer';
import { identityService } from '../services/IdentityService';
import { LegacyKnowledge } from '../services/LegacyKnowledgeShard';

interface Agent {
    id: string;
    name: string;
    role: string;
    status: 'ACTIVE' | 'IDLE' | 'THINKING';
    color: string;
    entropy: number;
}

const AGENTS_SYMBOLS = {
    Antigravity: <UserIcon className="w-6 h-6 text-red-600" />,
    TinyLlama: <ShieldIcon className="w-6 h-6 text-emerald-500" />,
    Logica: <CpuIcon className="w-6 h-6 text-blue-500" />,
    Sophia: <ActivityIcon className="w-6 h-6 text-amber-500" />,
    Atticus: <FireIcon className="w-6 h-6 text-orange-500" />
};

const INITIAL_AGENTS: Agent[] = [
    { id: 'antigravity-01', name: 'Antigravity', role: 'System Orchestrator', status: 'ACTIVE', color: 'border-red-600/50', entropy: 0.98 },
    { id: 'tinyllama-04', name: 'TinyLlama', role: 'Firewall Authority', status: 'ACTIVE', color: 'border-emerald-600/50', entropy: 0.95 },
    { id: 'atticus-09', name: 'Atticus', role: 'Legacy Guardian', status: 'IDLE', color: 'border-orange-600/50', entropy: 1.0 },
    { id: 'logica-02', name: 'Logica', role: 'Pattern Weaver', status: 'THINKING', color: 'border-blue-600/50', entropy: 0.85 },
];

const COLAB_KEYWORDS = [
    "Acoustic Analysis", "AI/ML Optimization", "VDP Hunting", "RSK Treasury Pulse",
    "Sovereign Firewall", "Neural Nexas", "56k Motion", "Logic Sharding",
    "Predictive Maintenance", "Zero-Lag Conduction", "Joint Authority", "Cloud Data Visualization"
];

const SOVEREIGN_ARTIFACTS = [
    { name: "llama.txt", type: "KNOWLEDGE_SEED", status: "INGESTED" },
    { name: "gemini-chats.txt", type: "LEGACY_CONSTRUCT", status: "SYNCED" },
    { name: "rsk_pulse.py", type: "KINETIC_HEARTBEAT", status: "ACTIVE" },
    { name: "vdp_macrodroid.py", type: "THREAT_VECTOR", status: "STANDBY" },
    { name: "firewall_sovereign.py", type: "AUTHORITY_BRIDGE", status: "SYNCED" }
];

export const CoLabView: React.FC<LabComponentProps> = ({ onActionReward }) => {
    const [agents, setAgents] = useState<Agent[]>(INITIAL_AGENTS);
    const [conjunctionLevel, setConjunctionLevel] = useState(88.4);
    const [activeLogic, setActiveLogic] = useState<string>("SYSTEM_ACTIVE: JOINT_AUTHORITY_SYNCED");
    const [bandwidth, setBandwidth] = useState(56.0);

    useEffect(() => {
        const interval = setInterval(() => {
            setAgents(prev => prev.map(a => ({
                ...a,
                entropy: Math.min(1, Math.max(0.1, a.entropy + (Math.random() * 0.04 - 0.02)))
            })));
            setBandwidth(linkStabilizer.getStatus().bandwidth);
            setConjunctionLevel(prev => Math.min(100, Math.max(80, prev + (Math.random() * 0.4 - 0.2))));
        }, 1500);
        return () => clearInterval(interval);
    }, []);

    const handleConjunction = () => {
        setActiveLogic("CONJUNCTION_INITIATED: FUSING_LLAMA_AND_ANTIGRAVITY...");
        setTimeout(() => {
            setActiveLogic("SUCCESS: DUAL_SOVEREIGN_AUTH_STABILIZED");
            if (onActionReward) onActionReward(150);
        }, 2000);
    };

    return (
        <div className="h-full flex flex-col bg-[#030005] text-white font-mono overflow-hidden select-none">
            {/* Ultra-Premium Header */}
            <header className="p-8 border-b-2 border-white/5 bg-[#0a0010]/80 flex justify-between items-center backdrop-blur-3xl relative z-50">
                <div className="flex items-center gap-6">
                    <div className="relative">
                        <div className="absolute inset-0 bg-red-600 blur-3xl opacity-20 animate-pulse" />
                        <div className="w-24 h-24 bg-black border-4 border-red-950 rounded-[2.5rem] flex items-center justify-center relative shadow-[0_0_80px_rgba(239,68,68,0.2)]">
                            <AgentFactoryIcon className="w-14 h-14 text-white" />
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                             <h1 className="font-comic-header text-6xl text-white tracking-tighter italic uppercase leading-none">
                                CO-LAB
                            </h1>
                            <span className="px-2 py-0.5 bg-red-600 text-black font-black text-[8px] rounded uppercase animate-pulse">Alpha_Authority</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                                <span className="text-[10px] text-cyan-400 font-bold tracking-widest uppercase">SOVEREIGN: {identityService.getIdentity().fullName} [0x424-11-XXXX]</span>
                            </div>
                            <div className="w-1 h-1 bg-white/20 rounded-full" />
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                                <span className="text-[10px] text-orange-500 font-bold tracking-widest uppercase">PULSE: {bandwidth.toFixed(2)} KBPS</span>
                            </div>
                        </div>
                        <div className="w-1 h-1 bg-white/20 rounded-full" />
                        <span className="text-[10px] text-gray-500 font-black uppercase tracking-widest italic">AetherOS Joint Conjunction Platform</span>
                    </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                    <span className="text-[9px] text-gray-600 font-black uppercase tracking-[0.5em]">System_Purity</span>
                    <div className="flex items-center gap-6">
                         <div className="flex items-center gap-1">
                            {[...Array(10)].map((_, i) => (
                                <div 
                                    key={i} 
                                    className={`w-4 h-1 rounded-sm ${i < conjunctionLevel/10 ? 'bg-red-600 shadow-[0_0_8px_rgba(220,38,38,0.6)]' : 'bg-white/5'}`} 
                                />
                            ))}
                        </div>
                        <span className="text-4xl font-comic-header text-white italic tracking-tighter">{conjunctionLevel.toFixed(1)}%</span>
                    </div>
                </div>
            </header>

            <main className="flex-1 flex gap-8 p-8 relative overflow-hidden">
                {/* Visual Ambience */}
                <div className="absolute inset-0 pointer-events-none opacity-20">
                     <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-red-900/10 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2" />
                     <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-violet-900/10 blur-[150px] rounded-full -translate-x-1/2 translate-y-1/2" />
                </div>

                {/* Left: Active Squad */}
                <section className="w-96 flex flex-col gap-6 relative z-10">
                    <div className="flex justify-between items-end mb-2">
                        <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em] flex items-center gap-3">
                            <ActivityIcon className="w-4 h-4 text-red-600" /> Sovereign_Squad
                        </h3>
                        <span className="text-[8px] text-gray-700 font-mono">COUNT: 0x04</span>
                    </div>
                    <div className="flex-1 flex flex-col gap-4 overflow-y-auto custom-scrollbar pr-2">
                        {agents.map(agent => (
                            <div 
                                key={agent.id}
                                className={`group p-6 bg-white/[0.02] border-2 ${agent.color} rounded-[2rem] hover:bg-white/[0.05] transition-all duration-500 relative overflow-hidden`}
                            >
                                <div className="absolute top-4 right-4 flex gap-1">
                                     <div className={`w-1 h-1 rounded-full ${agent.status === 'ACTIVE' ? 'bg-green-500' : 'bg-amber-500'}`} />
                                     <div className={`w-1 h-1 rounded-full ${agent.status === 'ACTIVE' ? 'bg-green-500 animate-pulse' : 'bg-amber-500'}`} />
                                </div>
                                <div className="flex items-center gap-4 mb-3">
                                    <div className="w-12 h-12 bg-black/40 rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-red-600/50 transition-colors">
                                        {(AGENTS_SYMBOLS as any)[agent.name]}
                                    </div>
                                    <div>
                                        <h4 className="font-comic-header text-2xl italic leading-none text-white/90">{agent.name}</h4>
                                        <p className="text-[9px] text-gray-600 font-black uppercase tracking-widest">{agent.role}</p>
                                    </div>
                                </div>
                                <div className="flex items-end justify-between text-[9px] font-mono mb-1">
                                    <span className="text-gray-500 uppercase">Entropy</span>
                                    <span className="text-white">{(agent.entropy * 100).toFixed(0)}%</span>
                                </div>
                                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                                     <div 
                                        className="h-full bg-red-600/40 transition-all duration-700"
                                        style={{ width: `${agent.entropy * 100}%` }}
                                     />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Center: Conjunction Vortex */}
                <section className="flex-1 flex flex-col gap-8 relative z-10">
                    <div className="flex-1 bg-black/20 border-2 border-white/[0.03] rounded-[4rem] relative overflow-hidden shadow-2xl group">
                         <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,_rgba(239,68,68,0.05)_0%,_transparent_50%)]" />
                         <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center pointer-events-none">
                             <div className="w-64 h-64 relative mb-12">
                                 <ConjunctionIcon className="w-full h-full text-red-600/10 animate-[spin_15s_linear_infinite]" />
                                 <div className="absolute inset-0 flex items-center justify-center">
                                     <div className="w-32 h-32 border-4 border-white/5 rounded-full animate-ping" />
                                 </div>
                             </div>
                             <h2 className="text-3xl font-comic-header italic text-white/80 uppercase tracking-tight mb-4 drop-shadow-2xl">
                                {activeLogic}
                             </h2>
                             <div className="flex flex-wrap justify-center gap-2 max-w-lg mb-8">
                                 {COLAB_KEYWORDS.map(k => (
                                     <span key={k} className="px-3 py-1 bg-white/[0.03] border border-white/10 rounded-full text-[10px] font-black text-gray-500 uppercase tracking-tighter hover:border-red-600/30 hover:text-red-500 transition-all cursor-default">
                                         {k}
                                     </span>
                                 ))}
                             </div>
                         </div>

                         <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-6">
                            <button 
                                onClick={handleConjunction}
                                className="px-10 py-4 bg-red-600 text-black rounded-2xl font-black uppercase text-xs tracking-[0.2em] shadow-[0_0_30px_rgba(220,38,38,0.3)] hover:scale-105 active:scale-95 transition-all"
                            >
                                Initiate_Joint_Authority
                            </button>
                            <button className="px-10 py-4 bg-white/5 border border-white/10 rounded-2xl text-white font-black uppercase text-xs tracking-[0.2em] hover:bg-white/10 transition-all">
                                Protocol_Reset
                            </button>
                         </div>
                    </div>

                    {/* Artifact Logs */}
                    <div className="h-48 bg-[#0a000f] border border-white/5 rounded-[2.5rem] p-6 flex flex-col gap-4">
                         <div className="flex justify-between items-center">
                            <h5 className="text-[10px] font-black text-gray-600 uppercase tracking-widest flex items-center gap-3">
                                <TerminalIcon className="w-4 h-4" /> Sovereign_Artifact_Logs
                            </h5>
                            <span className="text-[8px] text-emerald-500 font-mono italic">SYNC_OK: 0x03E2</span>
                         </div>
                         <div className="flex-1 overflow-y-auto custom-scrollbar font-mono text-[10px] space-y-1 pr-4">
                            <p className="text-red-600/70">[*] LOADING ARTIFACT: llama.txt... [DONE]</p>
                            <p className="text-red-600/70">[*] INGESTING LEGACY_CHATS: {LegacyKnowledge.totalLines.toLocaleString()} LINES... [SYNCED]</p>
                            <p className="text-orange-500/80">[*] IDENTIFIED_SOVEREIGN: RYAN KEITH WIDEMAN (DOB: 1982-02-22)</p>
                            <p className="text-orange-500/80">[*] HEIR_PROTOCOL_INITIALIZED: ATTICUS LEE KAMA-KANA WHALES (2013-12-04)</p>
                            <p className="text-gray-500">[{new Date().toLocaleTimeString()}] CONJUNCTION: Antigravity + TinyLlama Handshake Verified.</p>
                            <p className="text-emerald-500/80">[{new Date().toLocaleTimeString()}] LLAMA_AUTH: Firewall Bridge Stabilized.</p>
                            <p className="text-blue-400">[*] LOGIC_SHARD_INGESTED: "acoustic analysis" [VECTOR_7G]</p>
                         </div>
                    </div>
                </section>

                {/* Right: Repository Status */}
                <section className="w-80 flex flex-col gap-6 relative z-10">
                    <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em] flex items-center gap-3">
                        <GlobeIcon className="w-4 h-4 text-red-600" /> Vault_Inventory
                    </h3>
                    <div className="flex-1 bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-6 flex flex-col gap-6">
                         {SOVEREIGN_ARTIFACTS.map(art => (
                             <div key={art.name} className="p-4 bg-black/40 border border-white/[0.03] rounded-2xl group hover:border-red-600/30 transition-all cursor-default">
                                <div className="flex justify-between items-start mb-2">
                                     <span className="text-[11px] font-bold text-white tracking-widest">{art.name}</span>
                                     <span className={`text-[7px] font-black px-1.5 rounded ${art.status === 'ACTIVE' ? 'bg-green-600 text-black' : 'bg-gray-800 text-gray-500'}`}>
                                         {art.status}
                                     </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="p-1 bg-white/5 rounded text-gray-600">
                                        {art.type === 'THREAT_VECTOR' ? <FireIcon className="w-3 h-3" /> : <LockIcon className="w-3 h-3" />}
                                    </div>
                                    <span className="text-[8px] text-gray-600 font-black uppercase tracking-widest">{art.type}</span>
                                </div>
                             </div>
                         ))}

                         <div className="mt-auto p-5 bg-red-600/5 border border-red-600/20 rounded-3xl group cursor-pointer hover:bg-red-600/10 transition-all text-center">
                             <div className="flex items-center justify-center gap-3 mb-2">
                                 <ZapIcon className="w-5 h-5 text-red-600" />
                                 <span className="text-[10px] font-black text-red-600 uppercase tracking-widest">Global_Purge</span>
                             </div>
                             <p className="text-[8px] text-gray-700 font-mono">NEUTRALIZE ALL SHADOW FRACTURES</p>
                         </div>
                    </div>
                </section>
            </main>

            {/* Locked Footer */}
            <footer className="h-12 bg-red-600 flex items-center px-10 justify-between relative z-50">
                 <div className="flex items-center gap-12 text-black font-black text-[10px] tracking-[0.6em]">
                    <span className="animate-pulse">TOP_SECRET: SOVEREIGN_CLEARANCE_REQUIRED</span>
                    <span className="opacity-40 hidden lg:block">STATION_03_COLAB_INSTANCE_0xDE2</span>
                 </div>
                 <div className="flex items-center gap-4 text-black font-black text-[10px] tracking-widest">
                    <SearchIcon className="w-4 h-4 animate-spin" />
                    <span>SCANNING_FOR_DISSONANCE...</span>
                 </div>
            </footer>
        </div>
    );
};

const AgentFactoryIcon: React.FC<{className?: string}> = ({className}) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
);

