
import React, { useState, useEffect } from 'react';
import { 
    ClockIcon, 
    ZapIcon, 
    ActivityIcon, 
    BrainIcon, 
    ShieldIcon,
    SearchIcon,
    FlagIcon
} from './icons';
import { LegacyKnowledge } from '../services/LegacyKnowledgeShard';
import { identityService } from '../services/IdentityService';

interface TimelineShard {
    id: string;
    era: string;
    objective: string;
    probability: number;
    impact: string;
    status: 'HISTORICAL' | 'PROBABLE' | 'SINGULARITY';
}

export const ChronosVisionView: React.FC = () => {
    const [timeDilation, setTimeDilation] = useState(1.0);
    const [scannedShards, setScannedShards] = useState<TimelineShard[]>([]);
    const [corePulse, setCorePulse] = useState(0);

    useEffect(() => {
        // Initialize shards from LegacyKnowledge and identity
        const history = LegacyKnowledge.coreModules.map(m => ({
            id: m.id,
            era: "PAST_SYNC",
            objective: m.title,
            probability: 1.0,
            impact: "FOUNDATIONAL",
            status: 'HISTORICAL' as const
        }));

        const future = LegacyKnowledge.futureProjections.map((p, i) => ({
            id: `future-${i}`,
            era: p.era,
            objective: p.objective,
            probability: p.probability,
            impact: p.impact,
            status: (p.probability > 0.9 ? 'PROBABLE' : 'SINGULARITY') as 'PROBABLE' | 'SINGULARITY'
        }));

        setScannedShards([...history, ...future]);

        const interval = setInterval(() => {
            setCorePulse(p => (p + 1) % 100);
        }, 50);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="h-full flex flex-col bg-black text-white font-mono overflow-hidden relative select-none">
            {/* 4D Temporal Grid Overlay */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(20,20,30,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(20,20,30,0.5)_1px,transparent_1px)] bg-[size:50px_50px] [transform:perspective(500px)_rotateX(60deg)_translateY(-100px)] animate-[pulse_8s_infinite]" />
            </div>

            {/* Premium Header: Chronos Authority */}
            <header className="p-8 border-b border-white/10 bg-black/40 backdrop-blur-xl flex justify-between items-center relative z-20">
                <div className="flex items-center gap-6">
                    <div className="relative group">
                        <div className="absolute inset-0 bg-violet-600 blur-2xl opacity-20 group-hover:opacity-40 transition-opacity" />
                        <div className="w-16 h-16 border-2 border-violet-500/50 rounded-full flex items-center justify-center relative overflow-hidden">
                            <ClockIcon className="w-8 h-8 text-violet-400 animate-[spin_10s_linear_infinite]" />
                            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-violet-500/10 to-transparent animate-[shimmer_2s_infinite]" />
                        </div>
                    </div>
                    <div>
                        <h1 className="text-4xl font-black italic tracking-tighter uppercase leading-none mb-1">
                            CHRONOS_VISION
                        </h1>
                        <div className="flex items-center gap-3">
                            <span className="text-[10px] text-violet-500 font-bold tracking-[0.3em] uppercase">AI Temporal Foresight</span>
                            <div className="w-1 h-1 bg-white/20 rounded-full" />
                            <span className="text-[10px] text-gray-500 font-bold uppercase italic">Sovereign: {identityService.getSovereignShortName()}</span>
                        </div>
                    </div>
                </div>

                <div className="flex gap-4">
                    <div className="flex flex-col items-end">
                        <span className="text-[9px] text-gray-600 font-black uppercase tracking-widest mb-1">Time_Dilation</span>
                        <div className="flex items-center gap-2">
                             <input 
                                type="range" 
                                min="0.1" 
                                max="5.0" 
                                step="0.1" 
                                value={timeDilation} 
                                onChange={(e) => setTimeDilation(parseFloat(e.target.value))}
                                className="w-32 accent-violet-600 bg-white/5 rounded-full"
                             />
                             <span className="text-xs font-bold text-violet-400">{timeDilation.toFixed(1)}X</span>
                        </div>
                    </div>
                </div>
            </header>

            <main className="flex-1 flex flex-col relative overflow-hidden p-8">
                {/* Visual Core: The 4D Loom */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
                    <div className="w-[600px] h-[600px] border border-violet-500/10 rounded-full animate-[ping_4s_infinite] opacity-30" />
                    <div className="w-[400px] h-[400px] border border-cyan-500/20 rounded-full animate-[ping_3s_infinite] opacity-50" />
                    <div className="absolute w-[800px] h-1 bg-gradient-to-r from-transparent via-violet-500 to-transparent rotate-45 transform scale-x-150 blur-sm opacity-20" />
                    <div className="absolute w-[800px] h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent -rotate-45 transform scale-x-150 blur-sm opacity-20" />
                </div>

                {/* Shard Stream */}
                <div className="flex-1 overflow-x-auto custom-scrollbar flex items-center gap-12 px-20">
                    {scannedShards.map((shard, idx) => (
                        <div 
                            key={shard.id}
                            className={`flex-shrink-0 w-64 p-6 rounded-3xl border-2 backdrop-blur-md transition-all duration-700 hover:scale-105 relative group
                                ${shard.status === 'HISTORICAL' ? 'border-gray-800 bg-gray-900/40 opacity-60 grayscale hover:grayscale-0 hover:opacity-100' : 
                                  shard.status === 'PROBABLE' ? 'border-violet-500/40 bg-violet-950/20 shadow-[0_0_40px_rgba(139,92,246,0.1)]' : 
                                  'border-cyan-500/40 bg-cyan-950/20 shadow-[0_0_40px_rgba(6,182,212,0.1)]'}`}
                        >
                            {/* Connector Line */}
                            {idx < scannedShards.length - 1 && (
                                <div className="absolute top-1/2 -right-12 w-12 h-0.5 bg-gradient-to-r from-violet-500/20 to-violet-500/40" />
                            )}

                            <div className="flex justify-between items-start mb-4">
                                <span className={`text-[9px] font-black px-2 py-0.5 rounded-full ${shard.status === 'HISTORICAL' ? 'bg-gray-800 text-gray-400' : shard.status === 'PROBABLE' ? 'bg-violet-600 text-white' : 'bg-cyan-600 text-white'}`}>
                                    {shard.era}
                                </span>
                                <div className={`w-2 h-2 rounded-full ${shard.status === 'HISTORICAL' ? 'bg-gray-700' : 'bg-green-500 animate-pulse'}`} />
                            </div>

                            <h3 className="text-xl font-black italic tracking-tighter uppercase mb-2 leading-tight">
                                {shard.objective.replace(/_/g, ' ')}
                            </h3>

                            <div className="flex flex-col gap-2 mt-4">
                                <div className="flex justify-between text-[8px] font-bold text-gray-500 uppercase tracking-widest">
                                    <span>Probability</span>
                                    <span className="text-white">{(shard.probability * 100).toFixed(0)}%</span>
                                </div>
                                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                                    <div 
                                        className={`h-full transition-all duration-1000 ${shard.status === 'HISTORICAL' ? 'bg-gray-600' : shard.status === 'PROBABLE' ? 'bg-violet-500' : 'bg-cyan-500'}`}
                                        style={{ width: `${shard.probability * 100}%` }}
                                    />
                                </div>
                                <div className="mt-2 text-[9px] text-gray-400 italic font-medium">
                                    IMPACT: {shard.impact}
                                </div>
                            </div>

                            {/* Kinetic Decoration */}
                            <div className="absolute -bottom-2 -right-2 transform translate-x-1/2 translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <ZapIcon className="w-6 h-6 text-violet-500/20 blur-[1px]" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Legend / Status */}
                <div className="mt-8 flex justify-between items-end border-t border-white/10 pt-8 relative z-20">
                    <div className="flex gap-12">
                        <div className="flex flex-col gap-1">
                            <span className="text-[9px] text-gray-600 font-black uppercase tracking-widest">Active_Scan</span>
                            <div className="flex items-center gap-2">
                                <ActivityIcon className="w-4 h-4 text-violet-500" />
                                <span className="text-sm font-bold animate-pulse text-white/80">NEURAL_TEMPORAL_HANDSHAKE_ACTIVE</span>
                            </div>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-[9px] text-gray-600 font-black uppercase tracking-widest">Prediction_Engine</span>
                            <div className="flex items-center gap-2">
                                <BrainIcon className="w-4 h-4 text-cyan-500" />
                                <span className="text-sm font-bold text-white/80">v0.3-BETA [4D_MODE]</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 bg-violet-600/10 border border-violet-500/20 px-6 py-3 rounded-2xl">
                        <SearchIcon className="w-4 h-4 text-violet-400" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-violet-400">Scanning Future Logic Shards...</span>
                    </div>
                </div>
            </main>

            {/* Ambient Background Noise (Visual) */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-10">
                {[...Array(20)].map((_, i) => (
                    <div 
                        key={i}
                        className="absolute bg-white/20 rounded-full animate-float"
                        style={{
                            width: Math.random() * 4 + 'px',
                            height: Math.random() * 4 + 'px',
                            left: Math.random() * 100 + '%',
                            top: Math.random() * 100 + '%',
                            animationDuration: Math.random() * 10 + 5 + 's',
                            animationDelay: Math.random() * 5 + 's'
                        }}
                    />
                ))}
            </div>

            <style>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0) translateX(0); }
                    50% { transform: translateY(-50px) translateX(25px); }
                }
                @keyframes shimmer {
                    0% { transform: translateX(-100%) rotate(45deg); }
                    100% { transform: translateX(200%) rotate(45deg); }
                }
                .animate-float {
                    animation: float infinite linear;
                }
            `}</style>
        </div>
    );
};
