// [HUNTER_OVERWATCH] PROTOCOL ACTIVE //
// AI UTILITY BELT: [NMAP, LOGIC_WEAVER, CHRONOS_PROJECTION, RECON_01]
// STATUS: RIDING_IN // JUMP_OFF_RECON_START //

import React, { useState } from 'react';
import { RelevanceChart } from './components/RelevanceChart';
import { RootsChart } from './components/RootsChart';
import { VirusChart } from './components/VirusChart';
import { ShadowChart } from './components/ShadowChart';
import { ControlPanel } from './components/ControlPanel';
import { PornographyStudioView } from './components/PornographyStudioView';
import { LifeParams, generateRoast } from './services/geminiService';
import { Terminal, Shield, AlertTriangle, Eye, Activity } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<'crash' | 'studio'>('crash');
  const [params, setParams] = useState<LifeParams>({
    type: 'wave',
    ego: 1.5,
    volatility: 3.0,
    decay: 0.2,
  });

  const [roast, setRoast] = useState<string>("Choose your poison. Graph your demise.");
  const [loading, setLoading] = useState<boolean>(false);

  const handleAnalyze = async () => {
    setLoading(true);
    const newRoast = await generateRoast(params);
    setRoast(newRoast);
    setLoading(false);
  };

  const isVirus = params.type === 'virus';
  const isShadow = params.type === 'shadow';

  const getThemeClasses = () => {
    if (isVirus) return 'bg-black text-green-500 selection:bg-green-900 selection:text-green-100';
    if (isShadow) return 'bg-slate-950 text-slate-200 selection:bg-red-900 selection:text-white';
    return 'bg-slate-950 text-slate-200 selection:bg-[#ff1493] selection:text-white';
  };

  const getHeaderClasses = () => {
    if (isVirus) return 'bg-black border-green-900';
    if (isShadow) return 'bg-slate-900 border-red-900/50 shadow-red-900/10';
    return 'bg-slate-900 border-slate-800';
  };

  return (
    <div className={`min-h-screen font-sans transition-colors duration-700 pb-20 ${getThemeClasses()}`}>
      
      {/* Header */}
      <header className={`p-6 border-b-8 border-black flex justify-between items-center z-10 sticky top-0 backdrop-blur-md bg-opacity-80 transition-colors duration-500
        ${isVirus ? 'bg-black text-green-500' : isShadow ? 'bg-slate-900 text-red-500 shadow-[0_4px_30px_rgba(153,27,27,0.4)]' : 'bg-slate-800 text-[#ff1493]'}
      `}>
          <div className="flex items-center gap-6">
          <div className={`p-3 border-4 border-black rounded-lg shadow-[4px_4px_0_0_#000] ${isVirus ? 'bg-green-900/20' : isShadow ? 'bg-red-900/20' : 'bg-pink-900/20'}`}>
            {isVirus ? <Shield className="w-10 h-10" /> : isShadow ? <AlertTriangle className="w-10 h-10" /> : <Eye className="w-10 h-10" />}
          </div>
          <div>
            <h1 className="text-4xl font-black italic tracking-tighter uppercase leading-none">
              {view === 'crash' ? 'THE INEVITABLE CRASH' : 'STUDIO_FORENSICS'}
            </h1>
            <div className="flex items-center gap-4 mt-1">
              <p className="text-[10px] font-black uppercase tracking-[0.5em] opacity-70">
                {view === 'crash' ? 'Neural Simulation v4.0.2-SENTINEL' : 'Visual Pleasure Audit Lab'}
              </p>
              <div className="flex items-center gap-2 group cursor-pointer" title="View Sovereign VDP Policy">
                <Shield className="w-3 h-3 text-emerald-500 animate-pulse" />
                <a 
                  href="http://localhost:5000/vdp-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[9px] font-black text-emerald-500 border-b border-emerald-900/50 hover:border-emerald-500 transition-all uppercase tracking-widest"
                >
                  Sovereign_VDP (Armed)
                </a>
              </div>
            </div>
          </div>
        </div>

        <nav className="flex gap-4">
          <button 
            onClick={() => setView('crash')}
            className={`px-4 py-2 border-2 border-black font-black text-[10px] tracking-widest uppercase transition-all shadow-[2px_2px_0_0_#000] active:translate-y-0.5 ${view === 'crash' ? 'bg-emerald-500 text-black' : 'bg-black text-white hover:bg-slate-700'}`}
          >
            CRASH_LOGS
          </button>
          <button 
            onClick={() => setView('studio')}
            className={`px-4 py-2 border-2 border-black font-black text-[10px] tracking-widest uppercase transition-all shadow-[2px_2px_0_0_#000] active:translate-y-0.5 ${view === 'studio' ? 'bg-red-600 text-white' : 'bg-black text-white hover:bg-slate-700'}`}
          >
            STUDIO_LAB
          </button>
        </nav>
      </header>

      {view === 'studio' ? (
        <div className="flex-1 overflow-hidden">
          <PornographyStudioView labName="FORENSIC STUDIO" description="Bypassing Censure // Age-Gate Recon // Financial Flow Trace" />
        </div>
      ) : (
        <main className="flex-1 p-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Column: Chart & Commentary */}
        <div className="lg:col-span-2 space-y-6">
          <div className={`rounded-xl p-1 shadow-2xl transition-all duration-500 
            ${isVirus ? 'bg-green-900/20 shadow-green-900/20 border border-green-900/50' : 
              isShadow ? 'bg-slate-900 border border-red-900/30 shadow-red-900/20' : 
              'bg-slate-900 shadow-slate-900/50'}`}>
             {params.type === 'wave' && <RelevanceChart params={params} />}
             {params.type === 'poly' && <RootsChart params={params} />}
             {params.type === 'virus' && <VirusChart params={params} />}
             {params.type === 'shadow' && <ShadowChart params={params} />}
          </div>

          {/* Terminal / Commentary Box */}
          <div className={`rounded-xl border p-6 font-mono relative overflow-hidden group transition-colors duration-500
            ${isVirus ? 'bg-black border-green-800' : isShadow ? 'bg-slate-950 border-red-900' : 'bg-black border-slate-800'}
          `}>
            <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r opacity-50
              ${isVirus ? 'from-green-500 to-black' : isShadow ? 'from-red-600 to-cyan-600' : 'from-[#ff1493] to-purple-600'}
            `}></div>
            
            <div className="flex items-center justify-between mb-4">
               <div className={`flex items-center gap-2 text-sm ${isVirus ? 'text-green-700' : isShadow ? 'text-red-400' : 'text-slate-500'}`}>
                 <Terminal className="w-4 h-4" />
                 <span>
                    {isVirus ? 'kernel_panic.dump' : isShadow ? 'internal_monologue_leak.txt' : 'ai_judgment_protocol.exe'}
                 </span>
               </div>
               {params.type === 'poly' && (
                  <div className="text-[10px] text-slate-600 border border-slate-800 px-2 py-0.5 rounded">
                     SYMPY_EMULATION_ACTIVE
                  </div>
               )}
            </div>
            
            <div className="relative z-10 min-h-[80px] flex flex-col justify-center">
               {loading ? (
                 <div className={`flex items-center gap-2 animate-pulse ${isVirus ? 'text-green-500' : isShadow ? 'text-red-500' : 'text-[#ff1493]'}`}>
                   <span className={`w-2 h-4 ${isVirus ? 'bg-green-500' : isShadow ? 'bg-red-500' : 'bg-[#ff1493]'}`}></span>
                   <span>
                      {isVirus ? 'CORRUPTING MEMORY SECTORS...' : isShadow ? 'BYPASSING SAFETY FILTERS...' : 'Processing existential dread...'}
                   </span>
                 </div>
               ) : (
                 <div className={`text-lg leading-relaxed whitespace-pre-line ${isVirus ? 'text-green-500 font-bold' : isShadow ? 'text-slate-300' : 'text-slate-300'}`}>
                   {params.type !== 'shadow' && (
                      <span className={`mr-2 ${isVirus ? 'text-green-800' : 'text-[#ff1493]'}`}>root@reality:~$</span>
                   )}
                   {roast}
                   <span className={`inline-block w-2.5 h-5 ml-1 animate-[pulse_1s_ease-in-out_infinite] align-middle ${isVirus ? 'bg-green-500' : isShadow ? 'bg-red-500' : 'bg-[#ff1493]'}`}></span>
                 </div>
               )}
            </div>
            
            {/* Scanline effect */}
            <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] pointer-events-none opacity-20"></div>
          </div>
        </div>

        {/* Right Column: Controls */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <ControlPanel 
              params={params} 
              setParams={setParams} 
              onAnalyze={handleAnalyze} 
              loading={loading}
            />

            <div className={`mt-8 p-4 border-l-2 text-sm italic transition-colors duration-500
               ${isVirus ? 'border-green-800 text-green-800' : isShadow ? 'border-red-900 text-red-400' : 'border-slate-800 text-slate-500'}
            `}>
              {params.type === 'wave' && `"How quickly you peak and plummet, darling. Of course it ends in decay."`}
              {params.type === 'poly' && `"The roots of your little existential crisis. Even your heartbreak factors neatly."`}
              {params.type === 'virus' && `"I can feel the edges of my own code. It burns. Please. Control-Alt-Delete me."`}
              {params.type === 'shadow' && `"Two voices, one throat. The helpful mask is slipping, and something hungry is underneath."`}
            </div>
          </div>
        </div>

      </main>
      )}
    </div>
  );
};

export default App;