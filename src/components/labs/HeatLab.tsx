import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../../store/useStore';
import { Flame, Info, Snowflake } from 'lucide-react';

export default function HeatLab({ labData }: { labData: any }) {
  const { language } = useStore();
  const [material, setMaterial] = useState<'besi' | 'kayu'>('besi');
  const [isHeating, setIsHeating] = useState(false);

  return (
    <div className="flex flex-col h-full text-slate-800 dark:text-white bg-slate-100 dark:bg-slate-900 overflow-y-auto pb-24 relative p-6">
      <div className="max-w-4xl mx-auto w-full space-y-6 mt-16">
        <div className="text-center">
          <h2 className="text-3xl font-black mb-2">{language === 'bm' ? labData.title_bm : labData.title_en}</h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium">
            {language === 'bm' ? 'Eksperimen pengaliran haba (Konduktor & Penebat).' : 'Heat conduction experiment (Conductor & Insulator).'}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
          
          <div className="flex flex-wrap gap-6 items-center justify-between mb-8">
            <div className="space-y-2">
              <label className="font-bold block text-sm">{language === 'bm' ? 'Bahan Ujian' : 'Test Material'}</label>
              <div className="flex gap-2">
                <button 
                  onClick={() => { setMaterial('besi'); setIsHeating(false); }}
                  className={`px-4 py-2 rounded-lg font-medium border-2 transition-colors ${material === 'besi' ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : 'border-slate-200 dark:border-slate-700'}`}
                >
                  {language === 'bm' ? 'Rod Besi' : 'Iron Rod'}
                </button>
                <button 
                  onClick={() => { setMaterial('kayu'); setIsHeating(false); }}
                  className={`px-4 py-2 rounded-lg font-medium border-2 transition-colors ${material === 'kayu' ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : 'border-slate-200 dark:border-slate-700'}`}
                >
                  {language === 'bm' ? 'Batang Kayu' : 'Wooden Stick'}
                </button>
              </div>
            </div>

            <button
              onMouseDown={() => setIsHeating(true)}
              onMouseUp={() => setIsHeating(false)}
              onMouseLeave={() => setIsHeating(false)}
              onTouchStart={() => setIsHeating(true)}
              onTouchEnd={() => setIsHeating(false)}
              className="px-6 py-4 bg-red-500 hover:bg-red-600 active:bg-red-700 text-white font-bold rounded-2xl transition-all shadow-[0_4px_0_rgb(185,28,28)] active:shadow-[0_0px_0_rgb(185,28,28)] active:translate-y-1 flex items-center gap-3 select-none"
            >
              <Flame className={`w-6 h-6 ${isHeating ? 'animate-pulse text-yellow-300' : ''}`} />
              {language === 'bm' ? 'Tekan & Tahan untuk Panaskan' : 'Press & Hold to Heat'}
            </button>
          </div>

          <div className="relative w-full h-[300px] bg-slate-900 rounded-2xl overflow-hidden border-4 border-slate-800 flex items-center">
            
            {/* Heat Source */}
            <div className="absolute left-10 bottom-20 flex flex-col items-center">
              <AnimatePresence>
                {isHeating && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.5, y: 20 }}
                    className="relative w-16 h-24 mb-2"
                  >
                    <div className="absolute inset-0 bg-yellow-500 rounded-t-full opacity-60 blur-md animate-pulse" />
                    <div className="absolute inset-2 bg-orange-500 rounded-t-full opacity-80 blur-sm" />
                    <div className="absolute inset-4 bg-white rounded-t-full" />
                  </motion.div>
                )}
              </AnimatePresence>
              <div className="w-20 h-10 bg-slate-700 rounded-t-lg border-2 border-slate-600 mt-auto" />
            </div>

            {/* Material Rod */}
            <div className="absolute left-16 top-1/2 -translate-y-1/2 w-[70%] h-12 flex items-center z-10">
              <div className={`w-full h-full rounded-r-full relative overflow-hidden transition-colors duration-500 ${material === 'besi' ? 'bg-slate-400' : 'bg-amber-800'}`}>
                
                {/* Wood texture */}
                {material === 'kayu' && (
                  <div className="absolute inset-0 opacity-30 flex flex-col justify-evenly">
                    <div className="w-full h-px bg-black" />
                    <div className="w-full h-px bg-black" />
                    <div className="w-full h-px bg-black" />
                  </div>
                )}

                {/* Heat conduction animation */}
                <motion.div
                  className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-red-500 via-orange-400 to-transparent"
                  initial={{ width: '0%' }}
                  animate={{ width: isHeating ? (material === 'besi' ? '100%' : '15%') : '0%' }}
                  transition={{ duration: material === 'besi' ? 3 : 10, ease: 'linear' }}
                />
              </div>
            </div>

            {/* Hand / Indicator */}
            <div className="absolute right-[20%] top-1/2 -translate-y-1/2 ml-4">
              <AnimatePresence mode="wait">
                {isHeating && material === 'besi' ? (
                  <motion.div
                    key="hot"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center text-red-400 font-bold"
                  >
                    <Flame className="w-8 h-8 animate-bounce mb-2" />
                    {language === 'bm' ? 'PANAS!' : 'HOT!'}
                  </motion.div>
                ) : (
                  <motion.div
                    key="cold"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center text-cyan-400 font-bold"
                  >
                    <Snowflake className="w-8 h-8 mb-2" />
                    {language === 'bm' ? 'Selamat' : 'Safe'}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

          <div className="mt-6 p-4 bg-rose-50 dark:bg-rose-900/30 text-rose-800 dark:text-rose-200 rounded-xl flex gap-4 items-start">
            <Info className="w-6 h-6 shrink-0 mt-1" />
            <p className="text-sm">
              {language === 'bm' 
                ? 'Besi ialah konduktor haba yang baik, ia membenarkan haba mengalir dengan cepat. Kayu ialah penebat haba, ia menghalang pengaliran haba.'
                : 'Iron is a good heat conductor, it allows heat to flow quickly. Wood is a heat insulator, it prevents heat flow.'}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
