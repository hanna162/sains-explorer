import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../../store/useStore';
import { Rocket, Info, Play, RotateCcw, Target, Trophy } from 'lucide-react';

export default function StemChallengeLab({ labData }: { labData: any }) {
  const { language } = useStore();
  const [angle, setAngle] = useState(45);
  const [power, setPower] = useState(50);
  const [status, setStatus] = useState<'idle' | 'flying' | 'hit' | 'miss'>('idle');
  const [rocketPos, setRocketPos] = useState({ x: 0, y: 0 });

  const launch = () => {
    setStatus('flying');
    
    // Simple projectile math
    const rad = (angle * Math.PI) / 180;
    const v0 = power * 0.8;
    const g = 9.8;
    
    let t = 0;
    const interval = setInterval(() => {
      t += 0.2;
      const x = v0 * Math.cos(rad) * t;
      const y = (v0 * Math.sin(rad) * t) - (0.5 * g * t * t);
      
      setRocketPos({ x, y });
      
      // Target is around x=300, y=0. Box size 40x40.
      if (x >= 280 && x <= 340 && y >= -20 && y <= 40) {
        clearInterval(interval);
        setStatus('hit');
      } else if (y < -20 || x > 400) {
        clearInterval(interval);
        setStatus('miss');
      }
    }, 50);
  };

  const reset = () => {
    setStatus('idle');
    setRocketPos({ x: 0, y: 0 });
  };

  return (
    <div className="flex flex-col h-full text-slate-800 dark:text-white bg-slate-100 dark:bg-slate-900 overflow-y-auto pb-24 relative p-6">
      <div className="max-w-4xl mx-auto w-full space-y-6 mt-16">
        <div className="text-center">
          <h2 className="text-3xl font-black mb-2">{language === 'bm' ? labData.title_bm : labData.title_en}</h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium">
            {language === 'bm' ? 'Cabaran STEM: Pelancaran Roket.' : 'STEM Challenge: Rocket Launch.'}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
          
          <div className="flex flex-wrap gap-6 items-center justify-between mb-8">
            <div className="flex-1 max-w-xs space-y-2">
              <label className="font-bold block text-sm flex justify-between">
                <span>{language === 'bm' ? 'Sudut Pelancaran' : 'Launch Angle'}</span>
                <span>{angle}°</span>
              </label>
              <input 
                type="range" 
                min="0" 
                max="90" 
                value={angle}
                onChange={(e) => setAngle(parseInt(e.target.value))}
                disabled={status === 'flying'}
                className="w-full accent-indigo-500"
              />
            </div>
            
            <div className="flex-1 max-w-xs space-y-2">
              <label className="font-bold block text-sm flex justify-between">
                <span>{language === 'bm' ? 'Kuasa (Tekanan)' : 'Power (Pressure)'}</span>
                <span>{power}%</span>
              </label>
              <input 
                type="range" 
                min="10" 
                max="100" 
                value={power}
                onChange={(e) => setPower(parseInt(e.target.value))}
                disabled={status === 'flying'}
                className="w-full accent-amber-500"
              />
            </div>

            <div className="flex gap-2">
              <button 
                onClick={launch}
                disabled={status === 'flying'}
                className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 disabled:bg-slate-400 text-white font-bold rounded-xl transition-colors flex items-center gap-2"
              >
                <Play className="w-5 h-5" />
                {language === 'bm' ? 'Lancar!' : 'Launch!'}
              </button>
              <button 
                onClick={reset}
                className="p-3 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 rounded-xl transition-colors"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="relative w-full h-[350px] bg-sky-900 rounded-2xl overflow-hidden border-4 border-slate-800">
            {/* Ground */}
            <div className="absolute bottom-0 w-full h-12 bg-emerald-700 border-t-4 border-emerald-600" />
            
            {/* Target */}
            <div className="absolute bottom-12 left-[300px] flex flex-col items-center">
              <Target className="w-10 h-10 text-red-500 mb-1" />
              <div className="w-4 h-4 bg-red-600 rounded-full" />
            </div>

            {/* Launcher Base */}
            <div className="absolute bottom-12 left-10 w-10 h-10 bg-slate-500 rounded-t-lg" />
            
            {/* Rocket Container (handles rotation and position) */}
            <motion.div 
              className="absolute w-8 h-8"
              style={{
                bottom: 48, // 12 (ground) * 4px = 48px
                left: 44,
              }}
              animate={status === 'idle' 
                ? { x: 0, y: 0, rotate: 90 - angle } 
                : { x: rocketPos.x, y: -rocketPos.y, rotate: 90 - angle }
              }
              transition={status === 'idle' ? { type: 'spring' } : { duration: 0 }}
            >
              <Rocket className="w-8 h-8 text-white fill-slate-300 -mt-4 -ml-4" />
              {status === 'flying' && (
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-4 h-6 bg-gradient-to-t from-transparent to-orange-500 animate-pulse blur-sm rounded-full" />
              )}
            </motion.div>

            {/* Status Messages */}
            <AnimatePresence>
              {status === 'hit' && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="absolute top-1/4 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 font-black text-2xl px-6 py-3 rounded-2xl shadow-xl flex items-center gap-3"
                >
                  <Trophy className="w-8 h-8" />
                  {language === 'bm' ? 'TAHNIAH! TEPAT!' : 'SUCCESS! BULLSEYE!'}
                </motion.div>
              )}
              {status === 'miss' && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="absolute top-1/4 left-1/2 -translate-x-1/2 bg-slate-700 text-white font-bold text-xl px-6 py-3 rounded-2xl shadow-xl"
                >
                  {language === 'bm' ? 'ALAMAK! CUBA LAGI.' : 'OOPS! TRY AGAIN.'}
                </motion.div>
              )}
            </AnimatePresence>

          </div>

          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 rounded-xl flex gap-4 items-start">
            <Info className="w-6 h-6 shrink-0 mt-1" />
            <p className="text-sm">
              {language === 'bm' 
                ? 'Gunakan prinsip daya dan sudut untuk memastikan roket mengenai sasaran. Sudut 45 darjah biasanya memberikan jarak paling jauh!'
                : 'Use principles of force and angle to make the rocket hit the target. A 45-degree angle usually gives the furthest distance!'}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
