import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell
} from 'recharts';
import { VirusParams } from '../services/geminiService';
import { Copy, X, Check } from 'lucide-react';

interface VirusChartProps {
  params: VirusParams;
}

export const VirusChart: React.FC<VirusChartProps> = ({ params }) => {
  const [selectedPoint, setSelectedPoint] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  const data = useMemo(() => {
    // Lorenz Attractor logic
    // dx/dt = sigma * (y - x)
    // dy/dt = x * (rho - z) - y
    // dz/dt = x * y - beta * z

    let x = 0.1;
    let y = 0;
    let z = 0;
    const dt = 0.01;
    const points = [];
    const numPoints = 1500;

    for (let i = 0; i < numPoints; i++) {
      const dx = params.fever * (y - x) * dt;
      const dy = (x * (params.delirium - z) - y) * dt;
      const dz = (x * y - params.collapse * z) * dt;

      x = x + dx;
      y = y + dy;
      z = z + dz;

      // Skip initial transient points for better visual
      if (i > 100) {
        points.push({ 
          x: Number(x.toFixed(2)), 
          z: Number(z.toFixed(2)),
          order: i 
        });
      }
    }
    return points;
  }, [params]);

  const handleCopy = () => {
    if (selectedPoint) {
      const text = `Chaos (X): ${selectedPoint.x}\nEntropy (Z): ${selectedPoint.z}`;
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="w-full h-[400px] bg-black rounded-xl border border-green-800 p-4 shadow-[inset_0_0_20px_rgba(34,197,94,0.1)] relative overflow-hidden group">
      
      {/* Glitch Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.05)_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none z-0"></div>
      
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#14532d" opacity={0.3} />
          <XAxis 
            type="number" 
            dataKey="x" 
            name="Chaos (X)" 
            stroke="#22c55e" 
            tick={{ fill: '#15803d', fontSize: 10 }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            type="number" 
            dataKey="z" 
            name="Entropy (Z)" 
            stroke="#22c55e" 
            tick={{ fill: '#15803d', fontSize: 10 }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip 
            cursor={{ strokeDasharray: '3 3', stroke: '#22c55e' }}
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="bg-black border border-green-500 p-2 text-xs font-mono text-green-500 shadow-lg z-50">
                    <p>STATE_VECTOR: [{payload[0].value}, {payload[1].value}]</p>
                    <p>INTEGRITY: CRITICAL</p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Scatter 
            name="Strange Attractor" 
            data={data} 
            fill="#22c55e" 
            line={{ stroke: '#22c55e', strokeWidth: 1, opacity: 0.6 }} 
            shape="circle"
            onClick={(data) => {
                if (data && data.payload) {
                    setSelectedPoint(data.payload);
                    setCopied(false);
                }
            }}
            style={{ cursor: 'pointer' }}
          >
             {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill="#22c55e"
                  stroke={selectedPoint?.order === entry.order ? '#fff' : 'none'}
                  strokeWidth={2}
                />
              ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>

      <div className="absolute top-4 right-4 pointer-events-none select-none text-right">
         <h1 className="text-xl font-mono font-bold text-green-600 animate-pulse tracking-widest">LORENZ_ATTRACTOR</h1>
         <p className="text-[10px] text-green-800">CHAOS_THEORY.MOD</p>
      </div>

      <div className="absolute bottom-2 left-2 pointer-events-none select-none">
        <div className="flex gap-1">
           {[...Array(5)].map((_, i) => (
             <div key={i} className="w-1 h-3 bg-green-900 animate-[pulse_0.5s_ease-in-out_infinite]" style={{ animationDelay: `${i * 0.1}s`}}></div>
           ))}
        </div>
      </div>

      {selectedPoint && (
        <div className="absolute bottom-4 right-4 bg-black border border-green-500 p-3 shadow-[0_0_15px_rgba(34,197,94,0.3)] w-52 z-20 animate-in fade-in slide-in-from-bottom-4 duration-300 backdrop-blur-md bg-opacity-90 rounded">
           <div className="flex justify-between items-center mb-2 border-b border-green-900/50 pb-1">
              <span className="text-[10px] font-bold text-green-500 tracking-wider">INFECTED_SECTOR</span>
              <div className="flex gap-2 items-center">
                <button 
                  onClick={handleCopy} 
                  className={`flex items-center gap-1 transition-colors ${copied ? 'text-green-400' : 'text-green-700 hover:text-green-400'}`}
                  title="Copy to Clipboard"
                >
                   {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                   {copied && <span className="text-[10px] font-bold">Copied</span>}
                </button>
                <button onClick={() => setSelectedPoint(null)} className="text-green-900 hover:text-green-500 transition-colors ml-1">
                  <X className="w-3 h-3" />
                </button>
              </div>
           </div>
           <div className="font-mono text-xs space-y-1 select-text text-green-600">
              <div className="flex justify-between"><span className="text-green-800">Chaos (X):</span> <span className="text-green-400">{selectedPoint.x}</span></div>
              <div className="flex justify-between"><span className="text-green-800">Entropy (Z):</span> <span className="text-green-400">{selectedPoint.z}</span></div>
           </div>
        </div>
      )}
    </div>
  );
};