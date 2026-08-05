import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../../store/useStore';
import { Play, RotateCcw, Info, CloudRain, Sun, ArrowUp, ArrowDown } from 'lucide-react';

export default function WaterCycleLab({ labData }: { labData: any }) {
  const { language } = useStore();
  const [stage, setStage] = useState(0); // 0: start, 1: evaporation, 2: condensation, 3: precipitation
  const [temperature, setTemperature] = useState(25);

  useEffect(() => {
    if (stage === 1 && temperature > 30) {
       const timer = setTimeout(() => setStage(2), 3000);
       return () => clearTimeout(timer);
    }
    if (stage === 2) {
       const timer = setTimeout(() => setStage(3), 3000);
       return () => clearTimeout(timer);
    }
    if (stage === 3) {
       const timer = setTimeout(() => setStage(0), 4000);
       return () => clearTimeout(timer);
    }
  }, [stage, temperature]);

  const startCycle = () => {
    if (temperature > 30) setStage(1);
    else alert(language === 'bm' ? 'Tingkatkan suhu untuk memulakan penyejatan!' : 'Increase temperature to start evaporation!');
  };

  const reset = () => {
    setStage(0);
    setTemperature(25);
  };

  return (
    <div className="flex flex-col h-full text-slate-800 dark:text-white bg-slate-100 dark:bg-slate-900 overflow-y-auto pb-24 relative p-6">
      <div className="max-w-4xl mx-auto w-full space-y-6 mt-16">
        <div className="text-center">
          <h2 className="text-3xl font-black mb-2">{language === 'bm' ? labData.title_bm : labData.title_en}</h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium">
            {language === 'bm' ? 'Simulasi proses kitaran air.' : 'Simulate the water cycle process.'}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
          
          <div className="flex flex-wrap gap-4 items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <button 
                onClick={startCycle}
                disabled={stage !== 0}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-colors disabled:opacity-50 ${stage !== 0 ? 'bg-slate-400 text-white' : 'bg-indigo-500 hover:bg-indigo-600 text-white'}`}
              >
                <Play className="w-5 h-5" />
                {language === 'bm' ? 'Mula Penyejatan' : 'Start Evaporation'}
              </button>
              
              <button 
                onClick={reset}
                className="p-3 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 rounded-xl transition-colors"
                title="Reset"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-4 bg-slate-100 dark:bg-slate-900 p-3 rounded-xl">
              <span className="font-bold text-sm">
                {language === 'bm' ? 'Suhu' : 'Temperature'}: {temperature}°C
              </span>
              <input 
                type="range" 
                min="10" 
                max="50" 
                step="5" 
                value={temperature}
                onChange={(e) => setTemperature(parseInt(e.target.value))}
                className="accent-indigo-500"
                disabled={stage !== 0}
              />
            </div>
          </div>

          <div className="relative w-full h-[400px] bg-cyan-50 dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700">
            {/* Sun */}
            <motion.div 
              className="absolute top-6 left-6 text-yellow-500"
              animate={{ 
                scale: temperature > 35 ? 1.5 : 1,
                rotate: temperature > 35 ? 360 : 0
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            >
              <Sun className="w-20 h-20 fill-current" />
            </motion.div>

            {/* Cloud */}
            <motion.div 
              className="absolute top-10 right-20 text-slate-400"
              animate={{ 
                scale: stage >= 2 ? 1.5 : 1,
                x: stage === 3 ? -100 : 0,
                color: stage >= 2 ? '#64748b' : '#cbd5e1'
              }}
            >
              <CloudRain className={`w-32 h-32 ${stage === 3 ? 'text-slate-600' : 'text-slate-300'}`} />
            </motion.div>

            {/* Rain */}
            <AnimatePresence>
              {stage === 3 && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute top-40 right-24 flex gap-4"
                >
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ y: 0, opacity: 1 }}
                      animate={{ y: 150, opacity: 0 }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
                      className="w-1.5 h-6 bg-blue-400 rounded-full"
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Evaporation */}
            <AnimatePresence>
              {stage === 1 && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute bottom-32 left-32 flex gap-8"
                >
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={`evap-${i}`}
                      initial={{ y: 0, opacity: 0.5 }}
                      animate={{ y: -100, opacity: 0 }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                    >
                      <ArrowUp className="w-8 h-8 text-blue-300" />
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Water Body */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-blue-500/80 backdrop-blur-sm" />
            
            {/* Ground */}
            <div className="absolute bottom-0 right-0 w-1/3 h-32 bg-emerald-600/90 rounded-tl-[100px]" />
          </div>

          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 rounded-xl flex gap-4 items-start">
            <Info className="w-6 h-6 shrink-0 mt-1" />
            <div>
              <p className="font-bold">
                {language === 'bm' ? 'Fasa Kitaran:' : 'Cycle Phase:'} 
                {stage === 0 ? (language === 'bm' ? ' Menunggu suhu sesuai.' : ' Waiting for suitable temperature.') : ''}
                {stage === 1 ? (language === 'bm' ? ' Penyejatan (Air menjadi wap air)' : ' Evaporation (Water turns to vapor)') : ''}
                {stage === 2 ? (language === 'bm' ? ' Pemeluwapan (Wap air membentuk awan)' : ' Condensation (Vapor forms clouds)') : ''}
                {stage === 3 ? (language === 'bm' ? ' Kerpasan (Hujan turun)' : ' Precipitation (Rain falls)') : ''}
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
