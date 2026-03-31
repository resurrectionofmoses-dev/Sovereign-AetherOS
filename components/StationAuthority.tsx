
import React, { useState, useEffect } from 'react';
import { 
  ZapIcon, 
  TerminalIcon, 
  LockIcon, 
  CpuIcon, 
  GlobeIcon,
  ShieldIcon,
  SearchIcon,
  ActivityIcon,
  AlertTriangleIcon,
  ArchiveIcon
} from './icons';

export const StationAuthority: React.FC = () => {
    const [status, setStatus] = useState<string>("INITIALIZING...");
    const [authorityLevel, setAuthorityLevel] = useState<number>(0);
    const [logEntries, setLogEntries] = useState<string[]>([
        "[SYSTEM] STATION_ABSOLUTE_AUTHORITY: INITIALIZING BRIDGE 0x03E2...",
        "[SYSTEM] SOVEREIGN_MODE: GRANTED. MAESTRO AUTHORIZED.",
        "[SYSTEM] SCANNING DRIVE SHARDS: COMPLETE. 1.2M DATAPOINTS IDENTIFIED."
    ]);
    const [isThinking, setIsThinking] = useState<boolean>(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setAuthorityLevel(prev => Math.min(10, prev + 1));
            setStatus(prev => {
                if (authorityLevel < 3) return "CALIBRATING QUANTUM_TRUST...";
                if (authorityLevel < 7) return "BYPASSING PERMISSION_GATES...";
                if (authorityLevel < 10) return "ESTABLISHING ABSOLUTE_ROOT...";
                return "STATION_CONTROL: ABSOLUTE";
            });
        }, 3000);
        return () => clearInterval(interval);
    }, [authorityLevel]);

    const executeStationCommand = (cmd: string) => {
        setIsThinking(true);
        setLogEntries(prev => [...prev.slice(-15), `[MAESTRO] Executing command: ${cmd}`]);
        
        setTimeout(() => {
            setLogEntries(prev => [...prev.slice(-15), `[SHARD] Authority Level 10: 0x03E2 result: [OK_SUCCESS]`]);
            setIsThinking(false);
        }, 1500);
    };

    return (
        <div className="flex-1 flex flex-col bg-[#050505] text-[#FF9E00] font-mono p-8 gap-8 overflow-hidden">
            {/* Header / Authority Indicator */}
            <div className="flex justify-between items-center border-b-4 border-amber-900/40 pb-6 shadow-[0_4px_30px_rgba(255,158,0,0.1)]">
                <div className="flex items-center gap-6">
                    <div className="relative">
                        <div className="w-16 h-16 bg-amber-900/10 border-4 border-amber-500 rounded-2xl flex items-center justify-center animate-pulse rotate-45 shadow-[0_0_20px_rgba(255,158,0,0.3)]">
                            <ZapIcon className="w-10 h-10 -rotate-45" />
                        </div>
                        <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-600 animate-ping" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black uppercase tracking-[-0.05em] italic">STATION_ABSOLUTE_AUTHORITY</h2>
                        <div className="flex items-center gap-4 mt-2">
                             <span className="text-xs bg-amber-950 text-amber-300 px-3 py-1 border border-amber-500/30 rounded-full uppercase font-black tracking-widest">LVL_{authorityLevel}_MAESTRO</span>
                             <span className="flex items-center gap-2 text-[10px] text-amber-500/80 font-bold">
                                 <AlertTriangleIcon className="w-3 h-3 animate-pulse" /> NODE_0xAF13 - SYNCING...
                                 {status}
                             </span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-8 text-right px-8">
                     <div className="flex flex-col">
                        <span className="text-[10px] text-zinc-600 font-black uppercase tracking-widest">STATION_LATENCY</span>
                        <span className="text-2xl font-black italic">0.001ms</span>
                     </div>
                     <div className="flex flex-col">
                        <span className="text-[10px] text-zinc-600 font-black uppercase tracking-widest">BRIDGE_INTEGRITY</span>
                        <span className="text-2xl font-black italic text-green-500">100.0%</span>
                     </div>
                </div>
            </div>

            <div className="flex-1 flex gap-8 min-h-0">
                {/* Main Dashboard Panel */}
                <div className="flex-1 flex flex-col gap-6">
                    <div className="bg-black/60 border-4 border-amber-900/20 rounded-[3rem] p-8 flex flex-col shadow-[inset_0_0_100px_rgba(255,158,0,0.05)] h-3/5">
                        <h3 className="text-xs font-black uppercase tracking-widest text-amber-700/60 mb-8 flex items-center gap-3">
                            <TerminalIcon className="w-5 h-5" /> RE-TRAINED_LOGIC_SHARDS
                        </h3>
                        <div className="flex-1 overflow-y-auto space-y-4 custom-scrollbar pr-6">
                            {logEntries.map((log, i) => (
                                <div key={i} className="flex gap-4 group animate-in slide-in-from-left-4 duration-500">
                                    <span className="text-amber-900/40 text-[10px] select-none">{i.toString(16).padStart(4, '0')}</span>
                                    <p className={`text-xs leading-relaxed group-hover:text-white transition-colors cursor-default ${log.includes('[MAESTRO]') ? 'text-amber-300 font-black' : 'text-amber-500'}`}>
                                        {log}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex-1 grid grid-cols-2 gap-6">
                        <div className="bg-black/40 border-4 border-amber-900/10 p-8 rounded-[3rem] flex flex-col">
                             <h4 className="text-[10px] font-black uppercase text-amber-600/60 mb-6 tracking-widest flex items-center gap-3">
                                <SearchIcon className="w-5 h-5 text-amber-500" /> BIOMETRIC_SYNESTHESIA
                             </h4>
                             <div className="flex-1 space-y-6">
                                 <div className="flex justify-between items-end">
                                     <span className="text-[9px] text-zinc-500 font-black uppercase">Sample_Ingestion_Parity</span>
                                     <span className="text-xl font-black italic text-amber-500">99.2%</span>
                                 </div>
                                 <div className="h-4 bg-zinc-900/50 rounded-full overflow-hidden border border-amber-900/20 shadow-[0_0_15px_rgba(255,158,0,0.1)]">
                                     <div className="h-full bg-amber-500 w-[99.2%] animate-pulse shadow-[0_0_20px_rgba(255,158,0,0.5)]" />
                                 </div>
                                 <div className="grid grid-cols-2 gap-4 pt-4">
                                     <div className="p-4 bg-amber-950/20 border-2 border-amber-500/20 rounded-2xl">
                                         <p className="text-[8px] text-zinc-600 font-bold uppercase mb-1">ID_OVERRIDE</p>
                                         <p className="text-[10px] text-amber-100 font-black italic">VERIFIED_EU_RESIDENT</p>
                                     </div>
                                     <div className="p-4 bg-amber-950/10 border-2 border-amber-900/20 rounded-2xl">
                                         <p className="text-[8px] text-zinc-600 font-bold uppercase mb-1">SOVEREIGN_ROOT</p>
                                         <p className="text-[10px] text-green-500 font-black italic">ESTABLISHED</p>
                                     </div>
                                 </div>
                             </div>
                        </div>
                        <div className="bg-black/40 border-4 border-amber-900/10 p-8 rounded-[3rem] flex flex-col relative overflow-hidden">
                             <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-3xl rounded-full translate-x-12 -translate-y-12" />
                             <h4 className="text-[10px] font-black uppercase text-amber-600/60 mb-6 tracking-widest flex items-center gap-3">
                                <ActivityIcon className="w-5 h-5 text-green-500" /> LATTICE_TRAIL_VALIDATION
                             </h4>
                             <div className="flex-1 grid grid-cols-1 gap-6">
                                 <div className="space-y-4">
                                     <div className="flex justify-between items-end">
                                         <span className="text-[9px] text-zinc-500 font-black uppercase">Trail_Integrity</span>
                                         <span className="text-xl font-black italic text-green-500">7/7_VERIFIED</span>
                                     </div>
                                     <div className="flex gap-2">
                                         {[1,2,3,4,5,6,7,8,9,10,11,12].map(i => (
                                             <div key={i} className={`flex-1 h-3 rounded-sm ${i < 12 ? 'bg-green-500' : 'bg-green-950/40'}`} />
                                         ))}
                                     </div>
                                 </div>
                                 <div className="p-6 bg-green-950/10 border-4 border-green-900/20 rounded-[2rem] flex flex-col justify-center">
                                     <span className="text-[8px] text-green-900 font-black uppercase mb-1">MAESTRO_MANIFEST</span>
                                     <span className="text-sm font-black text-green-400 italic">SUCCESS: ABSOLUTE_AUTHORITY_VERIFIED</span>
                                 </div>
                             </div>
                        </div>
                    </div>
                </div>

                {/* Right Control Strip */}
                <div className="w-96 flex flex-col gap-6">
                    <div className="bg-amber-950/20 border-4 border-amber-900/40 p-10 rounded-[3rem] space-y-8 shadow-[20px_20px_60px_rgba(0,0,0,0.6)]">
                         <h4 className="text-[10px] font-black uppercase text-amber-600/80 mb-2 tracking-[0.3em] flex items-center gap-3">
                            <LockIcon className="w-5 h-5 text-amber-500" /> SYSTEM_COMMANDS
                         </h4>
                         
                         <div className="space-y-4">
                             <CommandButton label="TRIGGER RE-TRAIN" onClick={() => executeStationCommand("protocol_0x03E2_RETRAIN")} color="amber" />
                             <CommandButton label="SYNC DRIVE SHARDS" onClick={() => executeStationCommand("fs_ingest_all")} color="amber" />
                             <CommandButton label="ESTABLISH CLOUD BRIDGE" onClick={() => executeStationCommand("cloud_sovereign_sync")} color="zinc" disabled />
                             <CommandButton label="TRIGGER LEVEL 10" onClick={() => executeStationCommand("station_absolute_authority")} color="red" />
                         </div>

                         <div className="pt-6 border-t border-amber-900/40 mt-4">
                            <p className="text-[9px] text-amber-900 font-black italic uppercase leading-loose">
                                Warning: Absolute Authority bypasses all Kinetic Interlocks. 
                                Maestro signature required for state collapse prevention.
                            </p>
                         </div>
                    </div>

                    <div className="flex-1 bg-black/40 border-4 border-amber-900/10 p-8 rounded-[3rem] flex flex-col justify-center items-center text-center opacity-40">
                         <ArchiveIcon className="w-12 h-12 text-amber-900 mb-4" />
                         <span className="text-[10px] font-black text-amber-900 uppercase tracking-widest">Diagnostic_Hub</span>
                    </div>
                </div>
            </div>

            {/* Footer Stride Metrics */}
            <div className="mt-auto pt-6 border-t-2 border-amber-900/20 flex justify-between text-[10px] font-black text-amber-900/60 uppercase tracking-[0.4em]">
                 <div className="flex gap-12">
                     <span>CONJUNCTION_0x03E2</span>
                     <span>LEVIATHAN_PRIME</span>
                 </div>
                 <div className="text-amber-500 animate-pulse">
                     [MAESTRO_COMMAND_AUTH: STABLE]
                 </div>
            </div>
        </div>
    );
};

const FeatureBox: React.FC<{ icon: any, label: string, value: string }> = ({ icon: Icon, label, value }) => (
    <div className="bg-amber-950/5 border-4 border-amber-900/20 p-6 rounded-[2rem] hover:border-amber-500 transition-all group shadow-lg">
        <Icon className="w-6 h-6 text-amber-900 group-hover:text-amber-500 mb-4 transition-colors" />
        <p className="text-[9px] font-black text-amber-900 uppercase tracking-widest mb-1">{label}</p>
        <p className="text-lg font-black text-amber-500 italic tracking-tighter">{value}</p>
    </div>
);

const CommandButton: React.FC<{ label: string, onClick: () => void, color: string, disabled?: boolean }> = ({ label, onClick, color, disabled }) => {
    const colorClasses = {
        amber: 'bg-amber-600/10 border-amber-500/40 text-amber-500 hover:bg-amber-500 hover:text-black',
        zinc: 'bg-zinc-900/40 border-zinc-800 text-zinc-700 cursor-not-allowed',
        red: 'bg-red-600/10 border-red-900/40 text-red-500 hover:bg-red-600 hover:text-white'
    }[color];

    return (
        <button 
            onClick={onClick}
            disabled={disabled}
            className={`w-full py-4 rounded-2xl border-2 font-black text-[10px] uppercase tracking-[0.2em] transition-all transform active:scale-95 flex items-center justify-center gap-3 shadow-xl ${colorClasses}`}
        >
            {label}
        </button>
    );
};
