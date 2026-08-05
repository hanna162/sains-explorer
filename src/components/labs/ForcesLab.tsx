import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useStore } from '../../store/useStore';
import { Play, RotateCcw, Info, ArrowRight, ArrowLeft } from 'lucide-react';

export default function ForcesLab({ labData }: { labData: any }) {
  const { language } = useStore();
  const [surface, setSurface] = useState<'licin' | 'kasar'>('licin');
  const [force, setForce] = useState(50);
  const [position, setPosition] = useState(0);

  const applyForce = () => {
    const friction = surface === 'licin' ? 10 : 40;
    const netForce = force - friction;
    
    if (netForce > 0) {
      setPosition(Math.min(300, position + netForce * 2));
    }
  };

  const reset = () => {
    setPosition(0);
  };

  return (
    <div className="flex flex-col h-full text-slate-800 dark:text-white bg-slate-100 dark:bg-slate-900 overflow-y-auto pb-24 relative p-6">
      <div className="max-w-4xl mx-auto w-full space-y-6 mt-16">
        <div className="text-center">
          <h2 className="text-3xl font-black mb-2">{language === 'bm' ? labData.title_bm : labData.title_en}</h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium">
            {language === 'bm' ? 'Eksperimen daya tolakan dan geseran.' : 'Experiment with push force and friction.'}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
          
          <div className="flex flex-wrap gap-6 items-center justify-between mb-8">
            <div className="space-y-2">
              <label className="font-bold block text-sm">{language === 'bm' ? 'Jenis Permukaan' : 'Surface Type'}</label>
              <div className="flex gap-2">
                <button 
                  onClick={() => { setSurface('licin'); reset(); }}
                  className={`px-4 py-2 rounded-lg font-medium border-2 transition-colors ${surface === 'licin' ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300' : 'border-slate-200 dark:border-slate-700'}`}
                >
                  {language === 'bm' ? 'Kaca (Licin)' : 'Glass (Smooth)'}
                </button>
                <button 
                  onClick={() => { setSurface('kasar'); reset(); }}
                  className={`px-4 py-2 rounded-lg font-medium border-2 transition-colors ${surface === 'kasar' ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300' : 'border-slate-200 dark:border-slate-700'}`}
                >
                  {language === 'bm' ? 'Karpet (Kasar)' : 'Carpet (Rough)'}
                </button>
              </div>
            </div>

            <div className="flex-1 max-w-xs space-y-2">
              <label className="font-bold block text-sm flex justify-between">
                <span>{language === 'bm' ? 'Daya Tolakan' : 'Push Force'}</span>
                <span>{force} N</span>
              </label>
              <input 
                type="range" 
                min="0" 
                max="100" 
                step="10" 
                value={force}
                onChange={(e) => setForce(parseInt(e.target.value))}
                className="w-full accent-indigo-500"
              />
            </div>
            
            <div className="flex gap-2 mt-6">
              <button 
                onClick={applyForce}
                className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white font-bold rounded-xl transition-colors flex items-center gap-2"
              >
                <ArrowRight className="w-5 h-5" />
                {language === 'bm' ? 'Tolak!' : 'Push!'}
              </button>
              <button 
                onClick={reset}
                className="p-3 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 rounded-xl transition-colors"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="relative w-full h-[250px] bg-sky-50 dark:bg-slate-800 rounded-2xl overflow-hidden border-2 border-slate-200 dark:border-slate-700">
            {/* Background / Surface */}
            <div className={`absolute bottom-0 w-full h-1/3 ${surface === 'licin' ? 'bg-cyan-100/50 backdrop-blur-sm border-t border-cyan-300' : 'bg-[#a37c59] bg-opacity-80 border-t-4 border-dashed border-[#8c6746]'}`} style={surface === 'kasar' ? { backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'10\' height=\'10\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M0 0h10v10H0z\' fill=\'%23a37c59\'/%3E%3Ccircle cx=\'5\' cy=\'5\' r=\'1\' fill=\'%238c6746\'/%3E%3C/svg%3E")' } : {}} />

            {/* Force Arrows */}
            <motion.div className="absolute top-10 left-10 flex gap-12 text-sm font-bold text-slate-500">
              <div className="flex items-center gap-2 text-green-600">
                <span>{language === 'bm' ? 'Daya: ' : 'Force: '}{force}N</span>
                <ArrowRight className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-2 text-red-500">
                <ArrowLeft className="w-5 h-5" />
                <span>{language === 'bm' ? 'Geseran: ' : 'Friction: '}{surface === 'licin' ? '10N' : '40N'}</span>
              </div>
            </motion.div>

            {/* Block */}
            <motion.div 
              className="absolute bottom-1/3 w-20 h-20 bg-amber-500 rounded-lg border-4 border-amber-600 shadow-lg flex items-center justify-center text-amber-900 font-bold"
              animate={{ x: position }}
              transition={{ type: 'spring', stiffness: 100, damping: 10 }}
              style={{ left: 50 }}
            >
              5kg
            </motion.div>
          </div>

          <div className="mt-6 p-4 bg-pink-50 dark:bg-pink-900/30 text-pink-800 dark:text-pink-200 rounded-xl flex gap-4 items-start">
            <Info className="w-6 h-6 shrink-0 mt-1" />
            <p className="text-sm">
              {language === 'bm' 
                ? 'Geseran ialah daya yang menentang pergerakan. Permukaan kasar mempunyai daya geseran yang lebih tinggi berbanding permukaan licin, menyebabkan objek lebih sukar digerakkan.'
                : 'Friction is a force that opposes motion. Rough surfaces have higher friction than smooth surfaces, making objects harder to move.'}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
