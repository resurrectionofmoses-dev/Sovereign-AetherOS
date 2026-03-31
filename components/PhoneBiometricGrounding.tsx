
import React, { useState, useEffect } from 'react';
import { FingerprintIcon, SmartphoneIcon, ActivityIcon } from './icons';

export const PhoneBiometricGrounding: React.FC = () => {
    const [signal, setSignal] = useState(0.98);
    const [status, setStatus] = useState("GROUNDED");

    useEffect(() => {
        const interval = setInterval(() => {
            setSignal(0.95 + Math.random() * 0.05);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex items-center gap-3 bg-black/40 border-2 border-green-500/20 px-4 py-2 rounded-2xl backdrop-blur-md shadow-[0_0_15px_rgba(34,197,94,0.1)] group hover:border-green-500/40 transition-all">
            <div className="relative">
                <SmartphoneIcon className="w-5 h-5 text-zinc-500 group-hover:text-green-500 transition-colors" />
                <FingerprintIcon className="absolute -top-1 -right-1 w-3 h-3 text-green-500 animate-pulse" />
            </div>
            <div className="flex flex-col">
                <div className="flex items-center gap-2">
                    <span className="text-[8px] font-black text-zinc-600 uppercase tracking-widest">Grounding_Status</span>
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />
                </div>
                <div className="flex items-baseline gap-2">
                    <span className="text-[10px] font-black italic text-green-500">{status}</span>
                    <span className="text-[8px] font-mono text-zinc-700">{(signal * 100).toFixed(1)}%</span>
                </div>
            </div>
            <ActivityIcon className="w-4 h-4 text-green-900/40 animate-pulse" />
        </div>
    );
};
