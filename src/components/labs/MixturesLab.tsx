import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../../store/useStore';
import { Play, RotateCcw, Info, Beaker, Check, X } from 'lucide-react';

export default function MixturesLab({ labData }: { labData: any }) {
  const { language } = useStore();
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [beakerState, setBeakerState] = useState<'empty' | 'mixing' | 'dissolved' | 'undissolved'>('empty');

  const items = [
    { id: 'gula', nameBM: 'Gula', nameEN: 'Sugar', soluble: true, color: 'bg-white' },
    { id: 'pasir', nameBM: 'Pasir', nameEN: 'Sand', soluble: false, color: 'bg-amber-700' },
    { id: 'garam', nameBM: 'Garam', nameEN: 'Salt', soluble: true, color: 'bg-slate-100' },
    { id: 'batu', nameBM: 'Batu Kerikil', nameEN: 'Pebbles', soluble: false, color: 'bg-stone-500' },
  ];

  const handleMix = () => {
    if (!selectedItem) return;
    setBeakerState('mixing');
    const item = items.find(i => i.id === selectedItem);
    
    setTimeout(() => {
      if (item?.soluble) {
        setBeakerState('dissolved');
      } else {
        setBeakerState('undissolved');
      }
    }, 2000);
  };

  const reset = () => {
    setSelectedItem(null);
    setBeakerState('empty');
  };

  return (
    <div className="flex flex-col h-full text-slate-800 dark:text-white bg-slate-100 dark:bg-slate-900 overflow-y-auto pb-24 relative p-6">
      <div className="max-w-4xl mx-auto w-full space-y-6 mt-16">
        <div className="text-center">
          <h2 className="text-3xl font-black mb-2">{language === 'bm' ? labData.title_bm : labData.title_en}</h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium">
            {language === 'bm' ? 'Uji keterlarutan bahan dalam air.' : 'Test solubility of materials in water.'}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
          
          <div className="flex flex-col md:flex-row gap-8">
            {/* Controls */}
            <div className="w-full md:w-1/3 space-y-6">
              <h3 className="font-bold text-lg">{language === 'bm' ? 'Pilih Bahan:' : 'Select Material:'}</h3>
              <div className="grid grid-cols-2 gap-3">
                {items.map(item => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedItem(item.id);
                      setBeakerState('empty');
                    }}
                    className={`p-3 rounded-xl border-2 font-medium transition-all ${selectedItem === item.id ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30' : 'border-slate-200 dark:border-slate-700 hover:border-indigo-300'}`}
                  >
                    <div className={`w-8 h-8 rounded-full ${item.color} mx-auto mb-2 border border-slate-300`} />
                    <span className="text-sm">{language === 'bm' ? item.nameBM : item.nameEN}</span>
                  </button>
                ))}
              </div>

              <button 
                onClick={handleMix}
                disabled={!selectedItem || beakerState !== 'empty'}
                className="w-full py-3 bg-indigo-500 hover:bg-indigo-600 disabled:bg-slate-400 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <Play className="w-5 h-5" />
                {language === 'bm' ? 'Kacau Air' : 'Stir Water'}
              </button>
              
              <button 
                onClick={reset}
                className="w-full py-3 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-slate-800 dark:text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-5 h-5" />
                {language === 'bm' ? 'Mula Semula' : 'Reset'}
              </button>
            </div>

            {/* Beaker Display */}
            <div className="w-full md:w-2/3 relative h-[350px] bg-slate-50 dark:bg-slate-800/50 rounded-2xl flex items-center justify-center border-2 border-slate-200 dark:border-slate-700">
              
              <div className="relative">
                {/* Beaker Glass */}
                <div className="w-40 h-48 border-4 border-t-0 border-slate-300 rounded-b-3xl relative overflow-hidden">
                  {/* Water */}
                  <motion.div 
                    className="absolute bottom-0 w-full bg-blue-300/50"
                    animate={{ height: beakerState === 'mixing' ? '85%' : '80%' }}
                  />
                  
                  {/* Item in beaker */}
                  <AnimatePresence>
                    {beakerState === 'mixing' && (
                      <motion.div 
                        initial={{ opacity: 1 }}
                        animate={{ 
                          opacity: items.find(i=>i.id===selectedItem)?.soluble ? 0 : 1,
                          rotate: 360,
                          y: [0, -10, 0]
                        }}
                        transition={{ duration: 2 }}
                        className={`absolute bottom-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-lg ${items.find(i=>i.id===selectedItem)?.color}`}
                      />
                    )}
                    {beakerState === 'undissolved' && (
                       <motion.div 
                        initial={{ opacity: 1, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`absolute bottom-2 left-1/2 -translate-x-1/2 w-16 h-8 rounded-lg ${items.find(i=>i.id===selectedItem)?.color}`}
                     />
                    )}
                  </AnimatePresence>
                </div>
                {/* Measuring lines */}
                <div className="absolute top-10 -left-6 w-4 h-0.5 bg-slate-300" />
                <div className="absolute top-20 -left-6 w-4 h-0.5 bg-slate-300" />
                <div className="absolute top-30 -left-6 w-4 h-0.5 bg-slate-300" />
              </div>

              {/* Status Badge */}
              <AnimatePresence>
                {(beakerState === 'dissolved' || beakerState === 'undissolved') && (
                  <motion.div 
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className={`absolute top-4 right-4 px-4 py-2 rounded-full font-bold flex items-center gap-2 text-white ${beakerState === 'dissolved' ? 'bg-green-500' : 'bg-red-500'}`}
                  >
                    {beakerState === 'dissolved' ? <Check className="w-5 h-5" /> : <X className="w-5 h-5" />}
                    {beakerState === 'dissolved' 
                      ? (language === 'bm' ? 'Bahan Larut' : 'Material Dissolved')
                      : (language === 'bm' ? 'Tidak Larut' : 'Not Dissolved')}
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

          <div className="mt-6 p-4 bg-purple-50 dark:bg-purple-900/30 text-purple-800 dark:text-purple-200 rounded-xl flex gap-4 items-start">
            <Info className="w-6 h-6 shrink-0 mt-1" />
            <p className="text-sm">
              {language === 'bm' 
                ? 'Bahan larut akan hancur dan sebati dengan air. Bahan tidak larut akan kekal di dalam air dan mendap ke bawah atau terapung.'
                : 'Soluble materials dissolve and mix evenly with water. Insoluble materials remain in the water and settle at the bottom or float.'}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
