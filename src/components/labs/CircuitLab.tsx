import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, Battery, CircleDashed, CheckCircle2, RotateCcw, HelpCircle, Lightbulb } from 'lucide-react';
import { useStore } from '../../store/useStore';

export default function CircuitLab({ labData }: { labData: any }) {
  const { language, addXP } = useStore();
  const [components, setComponents] = useState<string[]>([]);
  const [switchOn, setSwitchOn] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [completed, setCompleted] = useState(false);

  const inventory = [
    { id: 'battery', label: 'Bateri', icon: Battery },
    { id: 'wire', label: 'Wayar', icon: CircleDashed }, // Simulating wire
    { id: 'switch', label: 'Suis', icon: Zap }, // Simulating switch
    { id: 'bulb', label: 'Mentol', icon: Zap }
  ];

  // Quick lightbulb SVG icon workaround since Lightbulb isn't imported from lucide-react directly above
  const LightbulbIcon = (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.9 1.2 1.5 1.5 2.5" />
      <path d="M9 18h6" />
      <path d="M10 22h4" />
    </svg>
  );
  inventory[3].icon = Lightbulb as any;

  const isCircuitComplete = components.includes('battery') && 
                            components.includes('wire') && 
                            components.includes('switch') && 
                            components.includes('bulb');

  const isLightOn = isCircuitComplete && switchOn;

  const handleAddComponent = (id: string) => {
    if (!components.includes(id)) {
      setComponents([...components, id]);
    }
  };

  const handleToggleSwitch = () => {
    if (components.includes('switch')) {
      setSwitchOn(!switchOn);
      if (!completed && isCircuitComplete && !switchOn) {
        setCompleted(true);
        addXP(50);
      }
    }
  };

  const handleReset = () => {
    setComponents([]);
    setSwitchOn(false);
    setShowHint(false);
  };

  return (
    <div className="flex flex-col items-center justify-center p-4 sm:p-8 bg-slate-900 text-white relative w-full pb-20">
      
      {/* AI Tutor Hint Box */}
      <AnimatePresence>
        {showHint && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-8 w-80 bg-indigo-600 p-4 rounded-2xl shadow-xl z-20 border border-indigo-400"
          >
            <div className="flex gap-3 mb-2">
              <div className="w-8 h-8 rounded-full bg-white text-indigo-600 flex items-center justify-center font-black">AI</div>
              <h3 className="font-bold">Tutor Pintar</h3>
            </div>
            <p className="text-sm font-medium">
              Untuk melengkapkan litar, awak perlukan sumber tenaga (bateri), pengalir (wayar), alat kawalan (suis) dan beban (mentol).
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="text-center mb-8">
        <h2 className="text-3xl font-black mb-2">{language === 'bm' ? labData.title_bm : labData.title_en}</h2>
        <p className="text-slate-400 font-medium">Susun komponen untuk membina litar yang lengkap.</p>
      </div>

      <div className="w-full max-w-4xl flex flex-col md:flex-row gap-8 items-center justify-center">
        
        {/* Inventory */}
        <div className="bg-slate-800 p-6 rounded-3xl w-full md:w-64 shrink-0 border border-slate-700">
          <h3 className="font-bold mb-4 text-slate-300">Komponen</h3>
          <div className="grid grid-cols-2 md:grid-cols-1 gap-3">
            {inventory.map(item => {
              const used = components.includes(item.id);
              return (
                <button 
                  key={item.id}
                  onClick={() => handleAddComponent(item.id)}
                  disabled={used}
                  className={`p-3 rounded-xl flex flex-col items-center justify-center gap-2 transition-all ${
                    used ? 'bg-slate-700/50 text-slate-500 cursor-not-allowed' : 'bg-slate-700 hover:bg-slate-600 hover:scale-105 active:scale-95'
                  }`}
                >
                  <item.icon className="w-6 h-6" />
                  <span className="text-xs font-bold">{item.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Workbench */}
        <div className="flex-1 bg-slate-800 rounded-3xl border border-slate-700 p-8 flex flex-col items-center justify-center min-h-[400px] relative w-full">
          
          <div className="relative w-64 h-64">
            {/* SVG Circuit Path (dashed if incomplete, solid if complete) */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
              <rect x="10" y="10" width="80" height="80" fill="none" stroke={isCircuitComplete ? "#3b82f6" : "#475569"} strokeWidth="2" strokeDasharray={isCircuitComplete ? "0" : "5,5"} />
              {isLightOn && (
                <circle cx="50" cy="10" r="15" fill="#fef08a" opacity="0.3" filter="blur(5px)" />
              )}
            </svg>

            {/* Placed Components Overlay */}
            {components.includes('battery') && (
              <div className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 bg-slate-900 p-2 rounded-xl border-2 border-blue-500">
                <Battery className="w-8 h-8 text-blue-400" />
              </div>
            )}
            
            {components.includes('switch') && (
              <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-900 p-2 rounded-xl border-2 border-blue-500 cursor-pointer" onClick={handleToggleSwitch}>
                <Zap className={`w-8 h-8 ${switchOn ? 'text-blue-400' : 'text-slate-500'}`} />
              </div>
            )}
            
            {components.includes('bulb') && (
              <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 bg-slate-900 p-2 rounded-xl border-2 border-blue-500">
                <LightbulbIcon className={`w-8 h-8 ${isLightOn ? 'text-yellow-400 fill-yellow-400 drop-shadow-[0_0_10px_rgba(253,224,71,0.8)]' : 'text-slate-500'}`} />
              </div>
            )}
            
            {components.includes('wire') && (
              <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 bg-slate-900 p-2 rounded-xl border-2 border-blue-500">
                <CircleDashed className="w-8 h-8 text-blue-400" />
              </div>
            )}
          </div>

          <div className="mt-16 text-center">
            {completed ? (
              <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex items-center gap-2 text-emerald-400 font-bold bg-emerald-400/10 px-4 py-2 rounded-full">
                <CheckCircle2 className="w-5 h-5" /> Tahniah! Litar Lengkap (+50 XP)
              </motion.div>
            ) : isCircuitComplete ? (
              <p className="text-blue-400 font-bold animate-pulse">Litar telah disambung. Cuba hidupkan suis!</p>
            ) : (
              <p className="text-slate-400">Pilih komponen untuk membina litar.</p>
            )}
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex md:flex-col gap-4">
          <button onClick={() => setShowHint(!showHint)} className="p-4 bg-slate-800 hover:bg-slate-700 rounded-2xl border border-slate-700 text-indigo-400 transition-colors" title="Hint AI">
            <HelpCircle className="w-6 h-6" />
          </button>
          <button onClick={handleReset} className="p-4 bg-slate-800 hover:bg-slate-700 rounded-2xl border border-slate-700 text-rose-400 transition-colors" title="Reset">
            <RotateCcw className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
