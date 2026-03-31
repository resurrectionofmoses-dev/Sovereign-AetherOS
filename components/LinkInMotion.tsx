
import React, { useState, useEffect } from 'react';
import { linkStabilizer, LinkStatus } from '../services/LinkStabilizer';
import { SignalIcon, ActivityIcon } from './icons';

export const LinkInMotion: React.FC = () => {
    const [status, setStatus] = useState<LinkStatus>(linkStabilizer.getStatus());

    useEffect(() => {
        return linkStabilizer.subscribe(setStatus);
    }, []);

    return (
        <div className="flex items-center gap-4 px-4 py-2 bg-black/40 border border-white/5 rounded-xl backdrop-blur-md">
            <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${status.stable ? 'bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.6)]' : 'bg-red-500'} animate-pulse`} />
                <span className="text-[10px] font-black text-cyan-400 uppercase tracking-widest font-mono">
                    56K_MOTION
                </span>
            </div>
            
            <div className="h-4 w-px bg-white/10" />
            
            <div className="flex flex-col">
                <span className="text-[7px] text-gray-500 font-black uppercase">Bandwidth</span>
                <span className="text-[9px] text-white font-mono">{status.bandwidth.toFixed(1)} kbps</span>
            </div>

            <div className="flex flex-col">
                <span className="text-[7px] text-gray-500 font-black uppercase">Line Tension</span>
                <div className="flex items-center gap-1">
                    <div className="w-12 h-1 bg-gray-900 rounded-full overflow-hidden">
                        <div 
                            className="h-full bg-cyan-600 transition-all duration-500" 
                            style={{ width: `${status.tension}%` }} 
                        />
                    </div>
                    <span className="text-[8px] text-cyan-500 font-mono italic">{Math.floor(status.tension)}%</span>
                </div>
            </div>

            <div className="flex items-center gap-1 ml-2 opacity-50">
                <ActivityIcon className="w-3 h-3 text-cyan-700" />
                <span className="text-[8px] text-gray-700 font-mono">P_IDX: {status.packetCount.toString(16).toUpperCase()}</span>
            </div>

            <div className="h-4 w-px bg-white/10" />

            <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
                 <div className="flex flex-col">
                    <span className="text-[7px] text-emerald-600 font-black uppercase tracking-tighter shadow-sm">Local Authority</span>
                    <span className="text-[9px] text-emerald-400 font-black uppercase tracking-widest font-mono">TINYLLAMA_SYNCED</span>
                 </div>
            </div>
        </div>
    );
};
