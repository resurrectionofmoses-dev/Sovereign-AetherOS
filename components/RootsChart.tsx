import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ReferenceDot
} from 'recharts';
import { PolyParams } from '../services/geminiService';
import { Copy, X, Check } from 'lucide-react';

interface RootsChartProps {
  params: PolyParams;
}

export const RootsChart: React.FC<RootsChartProps> = ({ params }) => {
  const [selectedPoint, setSelectedPoint] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  const data = useMemo(() => {
    const points = [];
    // Adjust range to likely capture interesting behavior around small integer roots
    const range = 5; 
    const step = 0.1;
    
    for (let x = -1; x <= range; x += step) {
      // Cubic: y = x^3 + ax^2 + bx + c
      const y = Math.pow(x, 3) + (params.trauma * Math.pow(x, 2)) + (params.anxiety * x) + params.regret;
      points.push({
        x: x.toFixed(1),
        val: y,
      });
    }
    return points;
  }, [params]);

  const handleCopy = () => {
    if (selectedPoint) {
      const text = `Timeline (x): ${selectedPoint.x}\nHappiness (y): ${selectedPoint.val.toFixed(2)}`;
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="w-full h-[400px] bg-slate-900 rounded-xl border border-slate-700 p-4 shadow-inner relative overflow-hidden">
        {/* Math paper background effect */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,20,147,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,20,147,0.1)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none opacity-20"></div>

      <ResponsiveContainer width="100%" height="100%">
        <LineChart 
            data={data} 
            margin={{ top: 20, right: 30, left: 10, bottom: 20 }}
            onClick={(e) => {
                if (e && e.activePayload && e.activePayload.length) {
                    setSelectedPoint(e.activePayload[0].payload);
                    setCopied(false);
                }
            }}
            style={{ cursor: 'pointer' }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
          <XAxis 
            dataKey="x" 
            stroke="#94a3b8" 
            tick={{ fill: '#64748b', fontSize: 12 }}
            label={{ value: 'Life Timeline (x)', position: 'insideBottom', offset: -10, fill: '#94a3b8', fontSize: 12 }} 
          />
          <YAxis 
            stroke="#94a3b8" 
            tick={{ fill: '#64748b', fontSize: 12 }}
            label={{ value: 'Happiness (y)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 12 }}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', borderColor: '#ff1493', color: '#f8fafc' }}
            itemStyle={{ color: '#ff1493' }}
            formatter={(value: number) => [value.toFixed(2), 'Status']}
            labelFormatter={(label) => `x: ${label}`}
          />
          <ReferenceLine y={0} stroke="#ef4444" strokeWidth={2} strokeDasharray="4 4" label={{ value: "ROCK BOTTOM", fill: "#ef4444", fontSize: 10, position: 'insideRight' }} />
          <Line 
            type="monotone" 
            dataKey="val" 
            stroke="#ff1493" 
            strokeWidth={3} 
            dot={false} 
            activeDot={{ r: 6, fill: '#fff' }}
            animationDuration={500}
          />
          {selectedPoint && (
              <ReferenceDot 
                  x={selectedPoint.x} 
                  y={selectedPoint.val} 
                  r={6} 
                  fill="#ff1493" 
                  stroke="#fff"
                  strokeWidth={2}
              />
          )}
        </LineChart>
      </ResponsiveContainer>
      
      <div className="absolute top-4 left-4 pointer-events-none opacity-40 select-none">
        <h1 className="text-xl font-mono font-bold text-slate-500">ROOT FINDER</h1>
      </div>

      {selectedPoint && (
        <div className="absolute bottom-4 right-4 bg-slate-900 border border-[#ff1493] p-3 shadow-[0_0_15px_rgba(255,20,147,0.3)] w-52 z-20 animate-in fade-in slide-in-from-bottom-4 duration-300 backdrop-blur-md bg-opacity-90 rounded-lg">
           <div className="flex justify-between items-center mb-2 border-b border-[#ff1493]/30 pb-1">
              <span className="text-[10px] font-bold text-[#ff1493] tracking-wider">CALCULATED</span>
              <div className="flex gap-2 items-center">
                <button 
                  onClick={handleCopy} 
                  className={`flex items-center gap-1 transition-colors ${copied ? 'text-green-400' : 'text-slate-400 hover:text-white'}`}
                  title="Copy to Clipboard"
                >
                  {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copied && <span className="text-[10px] font-bold">Copied</span>}
                </button>
                <button onClick={() => setSelectedPoint(null)} className="text-slate-500 hover:text-white transition-colors ml-1">
                  <X className="w-3 h-3" />
                </button>
              </div>
           </div>
           <div className="font-mono text-xs space-y-1 select-text">
              <div className="flex justify-between"><span className="text-slate-400">Timeline:</span> <span className="text-white">{selectedPoint.x}</span></div>
              <div className="flex justify-between"><span className="text-[#ff1493]">Happiness:</span> <span className="text-white">{selectedPoint.val.toFixed(2)}</span></div>
           </div>
        </div>
      )}
    </div>
  );
};