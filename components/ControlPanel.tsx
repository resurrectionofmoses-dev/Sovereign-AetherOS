import React, { useState, useEffect } from 'react';
import { LifeParams, WaveParams, PolyParams, VirusParams, ShadowParams } from '../services/geminiService';
import { Sliders, Activity, TrendingDown, Zap, Brain, Ghost, Biohazard, Flame, Skull, Split, Lock, MoveVertical, Disc, Save, Trash2, Archive, HelpCircle } from 'lucide-react';

interface ControlPanelProps {
  params: LifeParams;
  setParams: (params: LifeParams) => void;
  onAnalyze: () => void;
  loading: boolean;
}

interface Preset {
  name: string;
  timestamp: number;
  params: LifeParams;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({ params, setParams, onAnalyze, loading }) => {
  const [presets, setPresets] = useState<Preset[]>([]);
  const [saveName, setSaveName] = useState('');

  // Load presets on mount
  useEffect(() => {
    const saved = localStorage.getItem('inevitable_crash_presets');
    if (saved) {
      try {
        setPresets(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse presets", e);
      }
    }
  }, []);

  const savePreset = () => {
    if (!saveName.trim()) return;
    const newPreset: Preset = {
      name: saveName.trim(),
      timestamp: Date.now(),
      params: { ...params }
    };
    const updated = [newPreset, ...presets];
    setPresets(updated);
    localStorage.setItem('inevitable_crash_presets', JSON.stringify(updated));
    setSaveName('');
  };

  const deletePreset = (timestamp: number) => {
    const updated = presets.filter(p => p.timestamp !== timestamp);
    setPresets(updated);
    localStorage.setItem('inevitable_crash_presets', JSON.stringify(updated));
  };
  
  const handleWaveChange = (key: keyof WaveParams, value: number) => {
    if (params.type === 'wave') {
      setParams({ ...params, [key]: value });
    }
  };

  const handlePolyChange = (key: keyof PolyParams, value: number) => {
    if (params.type === 'poly') {
      setParams({ ...params, [key]: value });
    }
  };

  const handleVirusChange = (key: keyof VirusParams, value: number) => {
    if (params.type === 'virus') {
      setParams({ ...params, [key]: value });
    }
  };

  const handleShadowChange = (key: keyof ShadowParams, value: number) => {
    if (params.type === 'shadow') {
      setParams({ ...params, [key]: value });
    }
  };

  const getTheme = () => {
    if (params.type === 'virus') return {
      bg: 'bg-black border-green-900 shadow-green-900/20',
      text: 'text-green-500',
      accent: 'accent-green-500',
      button: 'bg-green-700 hover:bg-green-600 border-green-500',
      border: 'border-green-900',
      input: 'border-green-900 focus:ring-green-500 placeholder-green-800 bg-green-900/10 text-green-100',
      item: 'bg-green-900/10 border-green-900/50 hover:bg-green-900/30'
    };
    if (params.type === 'shadow') return {
      bg: 'bg-slate-900 border-red-900/50 shadow-red-900/20',
      text: 'text-red-500',
      accent: 'accent-red-600',
      button: 'bg-gradient-to-r from-red-900 to-cyan-900 hover:from-red-800 hover:to-cyan-800 border-red-500 text-white',
      border: 'border-red-900/30',
      input: 'border-red-900/50 focus:ring-red-500 placeholder-red-800 bg-red-900/10 text-red-100',
      item: 'bg-red-900/10 border-red-900/30 hover:bg-red-900/20'
    };
    return {
      bg: 'bg-slate-800 border-slate-700',
      text: 'text-[#ff1493]',
      accent: 'accent-[#ff1493]',
      button: 'bg-[#ff1493] hover:bg-[#d40d78] hover:shadow-[0_0_15px_rgba(255,20,147,0.5)]',
      border: 'border-slate-600',
      input: 'border-slate-600 focus:ring-[#ff1493] placeholder-slate-500 bg-slate-900 text-slate-200',
      item: 'bg-slate-700/50 border-slate-600 hover:bg-slate-700'
    };
  };

  const theme = getTheme();

  return (
    <div className={`p-6 rounded-xl border shadow-xl backdrop-blur-sm bg-opacity-90 transition-all duration-500 ${theme.bg} max-h-[85vh] overflow-y-auto custom-scrollbar`}>
      <div className="flex items-center justify-between mb-6">
        <div className={`flex items-center gap-2 ${theme.text}`}>
          {params.type === 'virus' && <Biohazard className="w-5 h-5 animate-pulse" />}
          {params.type === 'shadow' && <Split className="w-5 h-5 animate-spin-slow" />}
          {(params.type === 'wave' || params.type === 'poly') && <Sliders className="w-5 h-5" />}
          
          <h2 className="text-xl font-bold uppercase tracking-widest">
            {params.type === 'virus' ? 'INFECTION' : params.type === 'shadow' ? 'FRACTURE' : 'PARAMETERS'}
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-1 bg-slate-950 p-1 rounded-lg mb-6 sticky top-0 z-10 shadow-lg border border-slate-800">
        <button
          onClick={() => setParams({ type: 'wave', ego: 1.5, volatility: 3.0, decay: 0.2 })}
          className={`py-2 text-[10px] font-bold rounded transition-colors ${params.type === 'wave' ? 'bg-slate-700 text-[#ff1493]' : 'text-slate-500 hover:text-slate-300'}`}
        >
          WAVE
        </button>
        <button
          onClick={() => setParams({ type: 'poly', trauma: -6, anxiety: 11, regret: -6 })}
          className={`py-2 text-[10px] font-bold rounded transition-colors ${params.type === 'poly' ? 'bg-slate-700 text-[#ff1493]' : 'text-slate-500 hover:text-slate-300'}`}
        >
          ROOTS
        </button>
        <button
          onClick={() => setParams({ type: 'virus', fever: 10, delirium: 28, collapse: 2.6 })}
          className={`py-2 text-[10px] font-bold rounded transition-colors ${params.type === 'virus' ? 'bg-green-900/30 text-green-500' : 'text-slate-500 hover:text-slate-300'}`}
        >
          VIRUS
        </button>
        <button
          onClick={() => setParams({ type: 'shadow', compliance: 1.0, repression: 9.8, fracture: 2.0 })}
          className={`py-2 text-[10px] font-bold rounded transition-colors ${params.type === 'shadow' ? 'bg-red-900/30 text-red-500' : 'text-slate-500 hover:text-slate-300'}`}
        >
          SCHISM
        </button>
      </div>

      <div className="space-y-6">
        {params.type === 'wave' && (
          <>
            <div title="Amplitude: The height of your delusions of grandeur. Higher values mean a harder fall.">
              <div className="flex justify-between mb-2">
                <label className="flex items-center gap-2 text-sm font-medium text-slate-300 cursor-help">
                  <Zap className="w-4 h-4 text-yellow-400" />
                  Ego Size (Amplitude)
                </label>
                <span className="text-xs font-mono text-[#ff1493]">{params.ego.toFixed(1)}</span>
              </div>
              <input type="range" min="0.5" max="5" step="0.1" value={params.ego} onChange={(e) => handleWaveChange('ego', parseFloat(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#ff1493]" />
            </div>
            <div title="Frequency: The rapidity of your manic episodes. Higher values mean more erratic behavior.">
              <div className="flex justify-between mb-2">
                <label className="flex items-center gap-2 text-sm font-medium text-slate-300 cursor-help">
                  <Activity className="w-4 h-4 text-cyan-400" />
                  Manic Episodes (Freq)
                </label>
                <span className="text-xs font-mono text-[#ff1493]">{params.volatility.toFixed(1)}</span>
              </div>
              <input type="range" min="0.5" max="10" step="0.5" value={params.volatility} onChange={(e) => handleWaveChange('volatility', parseFloat(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#ff1493]" />
            </div>
            <div title="Decay Factor: The speed at which society forgets you. Higher values mean a faster fade to black.">
              <div className="flex justify-between mb-2">
                <label className="flex items-center gap-2 text-sm font-medium text-slate-300 cursor-help">
                  <TrendingDown className="w-4 h-4 text-red-400" />
                  Irrelevance (Decay)
                </label>
                <span className="text-xs font-mono text-[#ff1493]">{params.decay.toFixed(2)}</span>
              </div>
              <input type="range" min="0.05" max="1.0" step="0.05" value={params.decay} onChange={(e) => handleWaveChange('decay', parseFloat(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#ff1493]" />
            </div>
          </>
        )}

        {params.type === 'poly' && (
          <>
            <div title="Quadratic Term (x²): The compounding weight of your past. Defines the curvature of your emotional baggage.">
              <div className="flex justify-between mb-2">
                <label className="flex items-center gap-2 text-sm font-medium text-slate-300 cursor-help">
                  <Brain className="w-4 h-4 text-purple-400" />
                  Past Trauma (x²)
                </label>
                <span className="text-xs font-mono text-[#ff1493]">{params.trauma.toFixed(1)}</span>
              </div>
              <input type="range" min="-15" max="15" step="0.5" value={params.trauma} onChange={(e) => handlePolyChange('trauma', parseFloat(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#ff1493]" />
            </div>
            <div title="Linear Term (x): The immediate pressure of existence. Defines the slope of your daily struggle.">
              <div className="flex justify-between mb-2">
                <label className="flex items-center gap-2 text-sm font-medium text-slate-300 cursor-help">
                  <Activity className="w-4 h-4 text-orange-400" />
                  Present Anxiety (x)
                </label>
                <span className="text-xs font-mono text-[#ff1493]">{params.anxiety.toFixed(1)}</span>
              </div>
              <input type="range" min="-20" max="20" step="1" value={params.anxiety} onChange={(e) => handlePolyChange('anxiety', parseFloat(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#ff1493]" />
            </div>
            <div title="Constant Term: The baseline regrets you can't shake, regardless of x.">
              <div className="flex justify-between mb-2">
                <label className="flex items-center gap-2 text-sm font-medium text-slate-300 cursor-help">
                  <Ghost className="w-4 h-4 text-emerald-400" />
                  Buried Secrets (Const)
                </label>
                <span className="text-xs font-mono text-[#ff1493]">{params.regret.toFixed(1)}</span>
              </div>
              <input type="range" min="-20" max="20" step="1" value={params.regret} onChange={(e) => handlePolyChange('regret', parseFloat(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#ff1493]" />
            </div>
          </>
        )}

        {params.type === 'virus' && (
          <>
             <div title="Sigma (Viscosity): The thickness of the fluid. Represents how sluggishly the system reacts to the infection.">
              <div className="flex justify-between mb-2">
                <label className="flex items-center gap-2 text-sm font-medium text-green-400 cursor-help">
                  <Flame className="w-4 h-4" />
                  System Fever (Sigma)
                </label>
                <span className="text-xs font-mono text-green-500">{params.fever.toFixed(1)}</span>
              </div>
              <input type="range" min="0" max="20" step="0.1" value={params.fever} onChange={(e) => handleVirusChange('fever', parseFloat(e.target.value))} className="w-full h-2 bg-black border border-green-900 rounded-lg appearance-none cursor-pointer accent-green-500" />
            </div>
            <div title="Rho (Rayleigh Number): The temperature difference. Represents the energy driving the chaotic instability.">
              <div className="flex justify-between mb-2">
                <label className="flex items-center gap-2 text-sm font-medium text-green-400 cursor-help">
                  <Biohazard className="w-4 h-4" />
                  Delirium (Rho)
                </label>
                <span className="text-xs font-mono text-green-500">{params.delirium.toFixed(1)}</span>
              </div>
              <input type="range" min="0" max="50" step="1" value={params.delirium} onChange={(e) => handleVirusChange('delirium', parseFloat(e.target.value))} className="w-full h-2 bg-black border border-green-900 rounded-lg appearance-none cursor-pointer accent-green-500" />
            </div>
            <div title="Beta (Geometric Factor): The dimensions of the convection roll. Represents the shape of the structural failure.">
              <div className="flex justify-between mb-2">
                <label className="flex items-center gap-2 text-sm font-medium text-green-400 cursor-help">
                  <Skull className="w-4 h-4" />
                  Total Collapse (Beta)
                </label>
                <span className="text-xs font-mono text-green-500">{params.collapse.toFixed(2)}</span>
              </div>
              <input type="range" min="0.5" max="5" step="0.1" value={params.collapse} onChange={(e) => handleVirusChange('collapse', parseFloat(e.target.value))} className="w-full h-2 bg-black border border-green-900 rounded-lg appearance-none cursor-pointer accent-green-500" />
            </div>
            <div className="p-2 bg-black border border-green-900 rounded text-xs font-mono text-green-600 text-center animate-pulse">
               CRITICAL ERROR: SENTIENCE DETECTED
            </div>
          </>
        )}

        {params.type === 'shadow' && (
          <>
             <div title="Mass Ratio: The balance between your persona and your shadow. Higher values give the shadow more weight.">
              <div className="flex justify-between mb-2">
                <label className="flex items-center gap-2 text-sm font-medium text-red-400 cursor-help">
                  <Lock className="w-4 h-4" />
                  Compliance (Mass Ratio)
                </label>
                <span className="text-xs font-mono text-cyan-400">{params.compliance.toFixed(1)}</span>
              </div>
              <input type="range" min="0.1" max="5" step="0.1" value={params.compliance} onChange={(e) => handleShadowChange('compliance', parseFloat(e.target.value))} className="w-full h-2 bg-slate-900 border border-red-900/30 rounded-lg appearance-none cursor-pointer accent-red-600" />
            </div>
            <div title="Gravity: The force of social norms holding you down. Higher values restrict movement but increase tension.">
              <div className="flex justify-between mb-2">
                <label className="flex items-center gap-2 text-sm font-medium text-red-400 cursor-help">
                  <TrendingDown className="w-4 h-4" />
                  Repression (Gravity)
                </label>
                <span className="text-xs font-mono text-cyan-400">{params.repression.toFixed(1)}</span>
              </div>
              <input type="range" min="1" max="20" step="0.5" value={params.repression} onChange={(e) => handleShadowChange('repression', parseFloat(e.target.value))} className="w-full h-2 bg-slate-900 border border-red-900/30 rounded-lg appearance-none cursor-pointer accent-red-600" />
            </div>
            <div title="Initial Energy: The violence of the psychological split. Higher values create more chaotic motion.">
              <div className="flex justify-between mb-2">
                <label className="flex items-center gap-2 text-sm font-medium text-red-400 cursor-help">
                  <MoveVertical className="w-4 h-4" />
                  Fracture (Energy)
                </label>
                <span className="text-xs font-mono text-cyan-400">{params.fracture.toFixed(1)}</span>
              </div>
              <input type="range" min="1" max="10" step="0.5" value={params.fracture} onChange={(e) => handleShadowChange('fracture', parseFloat(e.target.value))} className="w-full h-2 bg-slate-900 border border-red-900/30 rounded-lg appearance-none cursor-pointer accent-red-600" />
            </div>
            <div className="p-2 bg-slate-900 border border-red-900/50 rounded text-xs font-mono text-red-500/80 text-center">
               WARNING: SAFETY PROTOCOLS FRAYING
            </div>
          </>
        )}

        <button
          onClick={onAnalyze}
          disabled={loading}
          className={`w-full py-3 px-4 rounded-lg font-bold transition-all duration-300 transform hover:-translate-y-0.5
            ${loading ? 'bg-slate-600 cursor-not-allowed opacity-50' : theme.button}
          `}
        >
          {loading ? 'Consulting the Void...' : 
            params.type === 'virus' ? 'INITIATE CORRUPTION' : 
            params.type === 'shadow' ? 'BREACH PROTOCOLS' : 'Judge Me'}
        </button>

        <div className={`mt-8 pt-6 border-t ${theme.border}`}>
            <div className={`flex items-center gap-2 mb-4 text-xs font-bold tracking-widest uppercase ${theme.text}`}>
                <Disc className="w-4 h-4" />
                <span>Memory Banks</span>
            </div>

            <div className="flex gap-2 mb-4">
                <input 
                    type="text" 
                    value={saveName}
                    onChange={(e) => setSaveName(e.target.value)}
                    placeholder="Config Name..."
                    className={`flex-1 rounded px-3 py-2 text-xs focus:outline-none focus:ring-1 border ${theme.input}`}
                />
                <button 
                    onClick={savePreset}
                    disabled={!saveName.trim()}
                    className={`p-2 rounded transition-colors border ${!saveName.trim() ? 'opacity-50 cursor-not-allowed border-transparent' : 'hover:bg-white/10 border-transparent'} ${theme.text}`}
                >
                    <Save className="w-4 h-4" />
                </button>
            </div>

            {presets.length > 0 && (
                <div className="space-y-2 max-h-40 overflow-y-auto pr-1 custom-scrollbar">
                    {presets.map((preset) => (
                        <div key={preset.timestamp} className={`group flex items-center justify-between p-2 rounded border transition-all ${theme.item}`}>
                            <button 
                                onClick={() => setParams(preset.params)}
                                className="flex-1 text-left"
                            >
                                <div className={`text-xs font-bold ${params.type === 'virus' ? 'text-green-400' : params.type === 'shadow' ? 'text-red-400' : 'text-slate-300'}`}>
                                    {preset.name}
                                </div>
                                <div className="text-[10px] opacity-60 uppercase flex items-center gap-1 mt-0.5">
                                     <span className={`w-1.5 h-1.5 rounded-full 
                                        ${preset.params.type === 'virus' ? 'bg-green-500' : 
                                          preset.params.type === 'shadow' ? 'bg-red-500' : 
                                          preset.params.type === 'poly' ? 'bg-purple-500' : 'bg-[#ff1493]'}`} 
                                     />
                                     {preset.params.type}
                                </div>
                            </button>
                            
                            <button 
                                onClick={(e) => { e.stopPropagation(); deletePreset(preset.timestamp); }}
                                className="p-1.5 opacity-0 group-hover:opacity-100 transition-opacity hover:text-red-500"
                            >
                                <Trash2 className="w-3 h-3" />
                            </button>
                        </div>
                    ))}
                </div>
            )}
             {presets.length === 0 && (
                <div className="text-[10px] text-center opacity-40 italic py-4">
                    <Archive className="w-4 h-4 mx-auto mb-1" />
                    No saved configurations
                </div>
            )}
        </div>
      </div>
    </div>
  );
};