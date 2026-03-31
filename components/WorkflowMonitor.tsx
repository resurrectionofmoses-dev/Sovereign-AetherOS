
import React, { useState, useEffect, useRef } from 'react';
import { 
  ActivityIcon, 
  TerminalIcon, 
  ShieldIcon, 
  ZapIcon, 
  SearchIcon,
  CheckCircleIcon,
  WarningIcon as AlertCircleIcon,
  ActivityIcon as PulseIcon,
  GlobeIcon
} from './icons';

interface LogEntry {
  id: string;
  message: string;
  timestamp: string;
  type: 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR' | 'BRIDGE_IO';
  shard: string;
}

export const WorkflowMonitor: React.FC = () => {
  const [logs, setLogs] = useState<LogEntry[]>([
    { id: '1', message: "I/O Bridge Stabilized via .wslconfig (Protocol 0x03E2)", timestamp: new Date().toLocaleTimeString(), type: 'SUCCESS', shard: '0x03E2' },
    { id: '2', message: "Initializing Network Building Phase 2: Leviathan Sovereign Hub", timestamp: new Date().toLocaleTimeString(), type: 'INFO', shard: 'P-LEVI' }
  ]);
  const [activeWorkers, setActiveWorkers] = useState<number>(6);
  const [bridgeStrength, setBridgeStrength] = useState<number>(98.5);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  // Simulate build telemetry
  useEffect(() => {
    const interval = setInterval(() => {
      const types: LogEntry['type'][] = ['INFO', 'SUCCESS', 'BRIDGE_IO'];
      const messages = [
        "Syncing udev-worker shards...",
        "Packet flow deconstructed 0x00A1",
        "Sovereign Tunnel established at 1.2 PB/s",
        "Validating biometric identity 0x92...",
        "I/O Bridge latency normalized to 0.1ms"
      ];
      const newLog: LogEntry = {
        id: Math.random().toString(36),
        message: messages[Math.floor(Math.random() * messages.length)],
        timestamp: new Date().toLocaleTimeString(),
        type: types[Math.floor(Math.random() * types.length)],
        shard: `0x${Math.floor(Math.random() * 0xFFFF).toString(16).toUpperCase()}`
      };
      setLogs(prev => [...prev.slice(-19), newLog]);
      setBridgeStrength(95 + Math.random() * 5);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex-1 flex flex-col bg-[#010204] text-cyan-500 font-mono p-6 gap-6 overflow-hidden">
      {/* HUD Header */}
      <div className="flex justify-between items-center border-b-4 border-cyan-900/40 pb-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-cyan-900/20 border-2 border-cyan-500 rounded-xl flex items-center justify-center animate-pulse">
            <ActivityIcon className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl font-black uppercase tracking-tighter italic">WORKFLOW_MONITOR</h2>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-[10px] bg-cyan-950 text-cyan-300 px-2 py-0.5 border border-cyan-500/30 rounded uppercase font-black">0x03E2_OVERWATCH_v4</span>
              <span className="flex items-center gap-1.5 text-[9px] text-green-500">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                I/O_BRIDGE: STABLE
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <StatBox label="ACTIVE_WORKERS" value={activeWorkers.toString()} icon={PulseIcon} color="text-cyan-400" />
          <StatBox label="BRIDGE_STRENGTH" value={`${bridgeStrength.toFixed(1)}%`} icon={ZapIcon} color="text-amber-400" />
          <StatBox label="NETWORK_NODES" value="15/22" icon={GlobeIcon} color="text-purple-400" />
        </div>
      </div>

      <div className="flex-1 flex gap-6 min-h-0">
        {/* Main Log Feed */}
        <div className="flex-1 bg-black/40 border-4 border-cyan-900/20 rounded-3xl p-6 flex flex-col shadow-[inset_0_0_50px_rgba(34,211,238,0.05)]">
          <h3 className="text-xs font-black uppercase tracking-widest text-cyan-700 mb-6 flex items-center gap-2">
            <TerminalIcon className="w-4 h-4" /> QUANTIZED_EVENT_STREAM
          </h3>
          <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-3 custom-scrollbar pr-4">
            {logs.map((log) => (
              <div key={log.id} className="flex gap-4 group animate-in slide-in-from-right-4 duration-300">
                <span className="text-[10px] text-cyan-900 border-r border-cyan-900/40 pr-3 font-bold">{log.timestamp}</span>
                <span className={`text-[10px] font-black px-2 py-0.5 rounded ${
                   log.type === 'SUCCESS' ? 'bg-green-500/10 text-green-500' :
                   log.type === 'WARNING' ? 'bg-amber-500/10 text-amber-500' :
                   log.type === 'ERROR' ? 'bg-red-500/10 text-red-500' :
                   log.type === 'BRIDGE_IO' ? 'bg-purple-500/10 text-purple-400' :
                   'bg-cyan-500/10 text-cyan-500'
                }`}>
                  [{log.shard}]
                </span>
                <p className={`text-[11px] leading-relaxed group-hover:text-white transition-colors ${log.type === 'BRIDGE_IO' ? 'italic' : ''}`}>
                  {log.message}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* System Health / Diagnostics Side Panel */}
        <div className="w-80 space-y-6">
           <div className="bg-cyan-950/20 border-4 border-cyan-900/40 p-6 rounded-3xl">
              <h4 className="text-[10px] font-black uppercase text-cyan-600 mb-4 tracking-widest flex items-center gap-2">
                <ShieldIcon className="w-4 h-4" /> BRIDGE_INTEGRITY
              </h4>
              <div className="space-y-4">
                 <HealthBar label="PLAN9_CACHE" value={82} status="OPTIMAL" />
                 <HealthBar label="UDEV_SATURATION" value={activeWorkers * 12} status="STABLE" />
                 <HealthBar label="MEMORY_FORGE" value={64} status="NOMINAL" />
              </div>
           </div>

           <div className="bg-black/80 border-4 border-purple-900/40 p-6 rounded-3xl flex-1 shadow-[20px_20px_60px_rgba(0,0,0,0.8)]">
              <h4 className="text-[10px] font-black uppercase text-purple-500 mb-4 tracking-widest flex items-center gap-2">
                <SearchIcon className="w-4 h-4" /> LEVIATHAN_NODE_SCANNER
              </h4>
              <div className="space-y-3 font-mono text-[9px]">
                 <div className="flex justify-between items-center text-zinc-500 italic">
                    <span>Searching for unindexed nodes...</span>
                    <ActivityIcon className="w-3 h-3 animate-spin" />
                 </div>
                 <div className="mt-4 space-y-2">
                    <div className="flex items-center gap-2 text-green-500">
                       <CheckCircleIcon className="w-3 h-3" /> NODE_0xAF11 - STABLE
                    </div>
                    <div className="flex items-center gap-2 text-green-500">
                       <CheckCircleIcon className="w-3 h-3" /> NODE_0xAF12 - STABLE
                    </div>
                    <div className="flex items-center gap-2 text-amber-500">
                       <AlertCircleIcon className="w-3 h-3 animate-pulse" /> NODE_0xAF13 - SYNCING...
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
      
      {/* Footer Metrics */}
      <div className="mt-auto pt-4 border-t-2 border-cyan-900/20 grid grid-cols-4 gap-4 text-[8px] font-black text-cyan-700 uppercase tracking-[0.2em]">
         <div className="flex items-center gap-2">
            <span className="text-white">WSL_VERSION:</span> 2.0_SOVEREIGN
         </div>
         <div className="flex items-center gap-2">
            <span className="text-white">CODE_AGENT:</span> ABSOLUTE_AUTHORITY
         </div>
         <div className="flex items-center gap-2">
            <span className="text-white">CONJUNCTION:</span> STABLE 0x03E2
         </div>
         <div className="text-right">
            BUILD_IN_PROGRESS_2026_MAR_11
         </div>
      </div>
    </div>
  );
};

const StatBox: React.FC<{ label: string, value: string, icon: any, color: string }> = ({ label, value, icon: Icon, color }) => (
  <div className="flex flex-col items-end">
    <div className="flex items-center gap-2 text-[8px] font-black text-zinc-600 uppercase tracking-widest mb-1">
      <Icon className={`w-3 h-3 ${color}`} />
      <span>{label}</span>
    </div>
    <span className="text-xl font-black text-white italic tracking-tighter">{value}</span>
  </div>
);

const HealthBar: React.FC<{ label: string, value: number, status: string }> = ({ label, value, status }) => (
  <div className="space-y-1.5">
    <div className="flex justify-between items-center text-[7px] font-black uppercase">
      <span className="text-zinc-500">{label}</span>
      <span className="text-cyan-500">{status}</span>
    </div>
    <div className="h-1 bg-cyan-900/20 rounded-full overflow-hidden">
      <div className="h-full bg-cyan-500 animate-[shimmer_2s_infinite]" style={{ width: `${value}%` }} />
    </div>
  </div>
);
