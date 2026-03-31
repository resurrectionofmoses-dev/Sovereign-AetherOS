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
import { WaveParams } from '../services/geminiService';
import { Copy, X, Check } from 'lucide-react';

interface RelevanceChartProps {
  params: WaveParams;
}

export const RelevanceChart: React.FC<RelevanceChartProps> = ({ params }) => {
  const [selectedPoint, setSelectedPoint] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  const data = useMemo(() => {
    const points = [];
    const step = 0.1;
    const maxTime = 10;
    
    for (let x = 0; x <= maxTime; x += step) {
      // Formula: y = A * sin(wx) * exp(-bx)
      const y = params.ego * Math.sin(params.volatility * x) * Math.exp(-params.decay * x);
      points.push({
        time: x.toFixed(1),
        relevance: y,
      });
    }
    return points;
  }, [params]);

  const gradientOffset = () => {
    const dataMax = Math.max(...data.map((i) => i.relevance));
    const dataMin = Math.min(...data.map((i) => i.relevance));
  
    if (dataMax <= 0) return 0;
    if (dataMin >= 0) return 1;
  
    return dataMax / (dataMax - dataMin);
  };
  
  const off = gradientOffset();

  const handleCopy = () => {
    if (selectedPoint) {
      const text = `Time: ${selectedPoint.time}\nRelevance: ${selectedPoint.relevance.toFixed(3)}`;
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="w-full h-[400px] bg-slate-900 rounded-xl border border-slate-700 p-4 shadow-inner relative overflow-hidden">
        {/* Background Grid Effect */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.9)_2px,transparent_2px),linear-gradient(90deg,rgba(15,23,42,0.9)_2px,transparent_2px)] bg-[size:20px_20px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none opacity-20"></div>

      <ResponsiveContainer width="100%" height="100%">
        <LineChart 
            data={data} 
            margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
            onClick={(e) => {
                if (e && e.activePayload && e.activePayload.length) {
                    setSelectedPoint(e.activePayload[0].payload);
                    setCopied(false);
                }
            }}
            style={{ cursor: 'pointer' }}
        >
          <defs>
            <linearGradient id="splitColor" x1="0" y1="0" x2="0" y2="1">
              <stop offset={off} stopColor="#ff1493" stopOpacity={1} />
              <stop offset={off} stopColor="#94a3b8" stopOpacity={1} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
          <XAxis 
            dataKey="time" 
            stroke="#94a3b8" 
            tick={{ fill: '#64748b', fontSize: 12 }}
            label={{ value: 'Time Wasted Chasing Highs', position: 'insideBottom', offset: -10, fill: '#94a3b8', fontSize: 12 }} 
          />
          <YAxis 
            stroke="#94a3b8" 
            tick={{ fill: '#64748b', fontSize: 12 }}
            label={{ value: 'The Inevitable Crash', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 12 }}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', borderColor: '#ff1493', color: '#f8fafc' }}
            itemStyle={{ color: '#ff1493' }}
            formatter={(value: number) => [value.toFixed(3), 'Relevance']}
            labelFormatter={(label) => `Time: ${label}`}
          />
          <ReferenceLine y={0} stroke="#475569" strokeWidth={1} />
          <Line 
            type="monotone" 
            dataKey="relevance" 
            stroke="url(#splitColor)" 
            strokeWidth={3} 
            dot={false} 
            activeDot={{ r: 6, fill: '#ff1493' }}
            animationDuration={1000}
          />
          {selectedPoint && (
              <ReferenceDot 
                  x={selectedPoint.time} 
                  y={selectedPoint.relevance} 
                  r={6} 
                  fill="#ff1493" 
                  stroke="#fff"
                  strokeWidth={2}
              />
          )}
        </LineChart>
      </ResponsiveContainer>
      
      {/* Snarky overlay text similar to matplotlib plt.text */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-20 select-none">
        <h1 className="text-4xl font-bold text-slate-500 rotate-12">DECAY IS NATURAL</h1>
      </div>

      {selectedPoint && (
        <div className="absolute bottom-4 left-4 bg-slate-900 border border-[#ff1493] p-3 shadow-[0_0_15px_rgba(255,20,147,0.3)] w-52 z-20 animate-in fade-in slide-in-from-bottom-4 duration-300 backdrop-blur-md bg-opacity-90 rounded-lg">
           <div className="flex justify-between items-center mb-2 border-b border-[#ff1493]/30 pb-1">
              <span className="text-[10px] font-bold text-[#ff1493] tracking-wider">DATA_POINT</span>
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
              <div className="flex justify-between"><span className="text-slate-400">Time:</span> <span className="text-white">{selectedPoint.time}</span></div>
              <div className="flex justify-between"><span className="text-[#ff1493]">Relevance:</span> <span className="text-white">{selectedPoint.relevance.toFixed(3)}</span></div>
           </div>
        </div>
      )}
    </div>
  );
};