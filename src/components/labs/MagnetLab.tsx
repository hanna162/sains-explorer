import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Magnet, HelpCircle, RotateCcw, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../store/useStore';

export default function MagnetLab({ labData }: { labData: any }) {
  const { language, addXP } = useStore();
  const [showHint, setShowHint] = useState(false);
  const [completed, setCompleted] = useState(false);
  
  // State for second magnet position and rotation
  const [magnet2Pos, setMagnet2Pos] = useState(150); // distance from center
  const [magnet2Flipped, setMagnet2Flipped] = useState(false);

  const handleTest = () => {
    // If poles are same (e.g. N-N), they repel. 
    // Magnet 1 (Left) has N on right side.
    // Magnet 2 (Right) default has S on left side (Attract).
    // If flipped, it has N on left side (Repel).
    
    if (magnet2Flipped) {
      // Repel
      setMagnet2Pos(250); // move further away
    } else {
      // Attract
      setMagnet2Pos(80); // snap together
      if (!completed) {
        setCompleted(true);
        addXP(50);
      }
    }
  };

  const handleReset = () => {
    setMagnet2Pos(150);
    setMagnet2Flipped(false);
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
            className="absolute top-8 w-80 bg-red-600 p-4 rounded-2xl shadow-xl z-20 border border-red-400"
          >
            <div className="flex gap-3 mb-2">
              <div className="w-8 h-8 rounded-full bg-white text-red-600 flex items-center justify-center font-black">AI</div>
              <h3 className="font-bold">Tutor Pintar</h3>
            </div>
            <p className="text-sm font-medium">
              Kutub yang sama (Utara-Utara atau Selatan-Selatan) akan menolak. Kutub yang berlainan (Utara-Selatan) akan menarik.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="text-center mb-12">
        <h2 className="text-3xl font-black mb-2">{language === 'bm' ? labData.title_bm : labData.title_en}</h2>
        <p className="text-slate-400 font-medium">Uji interaksi antara dua kutub magnet.</p>
      </div>

      <div className="w-full max-w-4xl flex flex-col items-center gap-12">
        
        {/* Lab Canvas */}
        <div className="bg-slate-800 rounded-3xl border border-slate-700 w-full p-12 h-[300px] flex items-center justify-center relative overflow-hidden">
          
          {/* Magnet 1 (Fixed) */}
          <div className="absolute left-1/3 -translate-x-1/2 flex shadow-xl">
            <div className="w-16 h-24 bg-blue-600 rounded-l-lg flex items-center justify-center font-black text-xl border-y-2 border-l-2 border-blue-400">S</div>
            <div className="w-16 h-24 bg-red-600 rounded-r-lg flex items-center justify-center font-black text-xl border-y-2 border-r-2 border-red-400">N</div>
          </div>

          {/* Magnet 2 (Movable) */}
          <motion.div 
            animate={{ 
              x: `calc(-50% + ${magnet2Pos}px)`,
              rotate: magnet2Flipped ? 180 : 0
            }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="absolute left-1/3 flex shadow-xl cursor-pointer"
            onClick={() => { if (magnet2Pos === 150) setMagnet2Flipped(!magnet2Flipped) }}
            title="Klik untuk terbalikkan kutub"
          >
            <div className="w-16 h-24 bg-blue-600 rounded-l-lg flex items-center justify-center font-black text-xl border-y-2 border-l-2 border-blue-400" style={{ transform: magnet2Flipped ? 'rotate(180deg)' : 'none' }}>S</div>
            <div className="w-16 h-24 bg-red-600 rounded-r-lg flex items-center justify-center font-black text-xl border-y-2 border-r-2 border-red-400" style={{ transform: magnet2Flipped ? 'rotate(180deg)' : 'none' }}>N</div>
          </motion.div>

        </div>

        {/* Controls */}
        <div className="flex flex-wrap gap-4 items-center justify-center">
          <button 
            onClick={() => setMagnet2Flipped(!magnet2Flipped)}
            disabled={magnet2Pos !== 150}
            className="px-6 py-3 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-bold transition-colors"
          >
            Terbalikkan Magnet
          </button>
          
          <button 
            onClick={handleTest}
            className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-black transition-colors shadow-lg shadow-red-900/50"
          >
            Uji Interaksi
          </button>
          
          <button onClick={() => setShowHint(!showHint)} className="p-3 bg-slate-800 hover:bg-slate-700 rounded-xl text-red-400 transition-colors" title="Hint">
            <HelpCircle className="w-6 h-6" />
          </button>
          <button onClick={handleReset} className="p-3 bg-slate-800 hover:bg-slate-700 rounded-xl text-slate-400 transition-colors" title="Reset">
            <RotateCcw className="w-6 h-6" />
          </button>
        </div>

        {completed && (
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex items-center gap-2 text-emerald-400 font-bold bg-emerald-400/10 px-6 py-3 rounded-full">
            <CheckCircle2 className="w-6 h-6" /> Konsep Difahami (+50 XP)
          </motion.div>
        )}
      </div>
    </div>
  );
}
