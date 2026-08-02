import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, RotateCcw, CheckCircle2, Play } from 'lucide-react';
import { useStore } from '../../store/useStore';

export default function GenericLab({ labData }: { labData: any }) {
  const { language, addXP } = useStore();
  const [showHint, setShowHint] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [running, setRunning] = useState(false);

  const handleStart = () => {
    setRunning(true);
    // Simulate experiment running
    setTimeout(() => {
      setRunning(false);
      if (!completed) {
        setCompleted(true);
        addXP(50);
      }
    }, 2000);
  };

  const handleReset = () => {
    setCompleted(false);
    setRunning(false);
    setShowHint(false);
  };

  const colorClass = labData.color.replace('bg-', 'text-');
  const borderClass = labData.color.replace('bg-', 'border-');

  return (
    <div className="flex flex-col items-center justify-center p-4 sm:p-8 bg-slate-900 text-white relative w-full pb-20">
      
      {/* AI Tutor Hint Box */}
      <AnimatePresence>
        {showHint && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`absolute top-8 w-80 ${labData.color} p-4 rounded-2xl shadow-xl z-20`}
          >
            <div className="flex gap-3 mb-2">
              <div className={`w-8 h-8 rounded-full bg-white ${colorClass} flex items-center justify-center font-black`}>AI</div>
              <h3 className="font-bold">Tutor Pintar</h3>
            </div>
            <p className="text-sm font-medium">
              Eksperimen ini menunjukkan konsep asas bagi {language === 'bm' ? labData.title_bm : labData.title_en}. Perhatikan perubahan yang berlaku selepas simulasi bermula.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="text-center mb-12">
        <h2 className="text-3xl font-black mb-2">{language === 'bm' ? labData.title_bm : labData.title_en}</h2>
        <p className="text-slate-400 font-medium">{language === 'bm' ? labData.description_bm : labData.description_en}</p>
      </div>

      <div className="w-full max-w-2xl flex flex-col items-center gap-8">
        
        {/* Lab Canvas */}
        <div className="bg-slate-800 rounded-3xl border border-slate-700 w-full p-12 min-h-[300px] flex flex-col items-center justify-center relative overflow-hidden">
          
          <AnimatePresence mode="wait">
            {!running && !completed ? (
              <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center">
                <div className={`w-24 h-24 mx-auto mb-4 rounded-full ${labData.color} bg-opacity-20 flex items-center justify-center`}>
                  <Play className={`w-10 h-10 ${colorClass}`} />
                </div>
                <p className="text-slate-400 font-bold">Sedia untuk bermula</p>
              </motion.div>
            ) : running ? (
              <motion.div key="running" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center">
                <div className="flex gap-2 justify-center mb-4">
                  {[0, 1, 2].map(i => (
                    <motion.div 
                      key={i}
                      animate={{ y: [0, -15, 0] }}
                      transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.2 }}
                      className={`w-6 h-6 rounded-full ${labData.color}`}
                    />
                  ))}
                </div>
                <p className="text-slate-400 font-bold animate-pulse">Simulasi sedang dijalankan...</p>
              </motion.div>
            ) : (
              <motion.div key="completed" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
                <CheckCircle2 className="w-24 h-24 text-emerald-500 mx-auto mb-4" />
                <p className="text-emerald-400 font-bold text-xl mb-2">Eksperimen Berjaya!</p>
                <p className="text-slate-400">+50 XP</p>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* Controls */}
        <div className="flex gap-4 items-center justify-center">
          <button 
            onClick={handleStart}
            disabled={running || completed}
            className={`px-8 py-3 ${labData.color} hover:brightness-110 text-white rounded-xl font-black transition-all disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            Mula Simulasi
          </button>
          
          <button onClick={() => setShowHint(!showHint)} className="p-3 bg-slate-800 hover:bg-slate-700 rounded-xl text-slate-400 transition-colors" title="Hint">
            <HelpCircle className="w-6 h-6" />
          </button>
          <button onClick={handleReset} className="p-3 bg-slate-800 hover:bg-slate-700 rounded-xl text-slate-400 transition-colors" title="Reset">
            <RotateCcw className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
