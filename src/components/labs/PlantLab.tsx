import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, Sun, Droplets, Wind, RotateCcw, CheckCircle2, Play, Sprout, Flower, Apple, HelpCircle } from 'lucide-react';
import { useStore } from '../../store/useStore';

export default function PlantLab({ labData }: { labData: any }) {
  const { language, addXP } = useStore();
  const [activeTab, setActiveTab] = useState<'struktur' | 'pertumbuhan' | 'fotosintesis' | 'kitaran'>('struktur');
  
  // Tab 1: Struktur (Simplified Drag & Drop / Click to identify)
  const [selectedPart, setSelectedPart] = useState<string | null>(null);
  const plantParts = [
    { id: 'bunga', bm: 'Bunga', en: 'Flower', color: 'text-pink-500', top: '10%', left: '50%' },
    { id: 'daun', bm: 'Daun', en: 'Leaf', color: 'text-emerald-500', top: '40%', left: '30%' },
    { id: 'buah', bm: 'Buah', en: 'Fruit', color: 'text-red-500', top: '35%', left: '70%' },
    { id: 'batang', bm: 'Batang', en: 'Stem', color: 'text-green-700', top: '60%', left: '50%' },
    { id: 'akar', bm: 'Akar', en: 'Roots', color: 'text-amber-700', top: '85%', left: '50%' },
  ];

  // Tab 2: Pertumbuhan
  const [water, setWater] = useState(50);
  const [light, setLight] = useState(50);
  const [growState, setGrowState] = useState<'idle' | 'growing' | 'done'>('idle');
  const [health, setHealth] = useState<'mati' | 'layu' | 'normal' | 'subur'>('normal');

  const runGrowthSimulation = () => {
    setGrowState('growing');
    setTimeout(() => {
      if (water < 20 || light < 20) setHealth('mati');
      else if (water > 80 && light > 80) setHealth('subur');
      else if (water < 40 || light < 40) setHealth('layu');
      else setHealth('normal');
      setGrowState('done');
      addXP(20);
    }, 2000);
  };

  // Tab 3: Fotosintesis
  const [photoSun, setPhotoSun] = useState(false);
  const [photoWater, setPhotoWater] = useState(false);

  // Tab 4: Kitar Hidup
  const [cycleStage, setCycleStage] = useState(0);
  const stages = ['Benih', 'Percambahan', 'Anak Pokok', 'Pokok Matang', 'Berbunga', 'Berbuah'];
  
  return (
    <div className="flex flex-col items-center p-4 sm:p-8 bg-slate-900 text-white w-full pb-20">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black mb-2">{language === 'bm' ? labData.title_bm : labData.title_en}</h2>
        <p className="text-slate-400 font-medium">{language === 'bm' ? labData.description_bm : labData.description_en}</p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {[
          { id: 'struktur', label: 'Struktur' },
          { id: 'pertumbuhan', label: 'Pertumbuhan' },
          { id: 'fotosintesis', label: 'Fotosintesis' },
          { id: 'kitaran', label: 'Kitar Hidup' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 rounded-xl font-bold transition-colors ${activeTab === tab.id ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="w-full max-w-4xl bg-slate-800 rounded-3xl border border-slate-700 p-8 min-h-[400px] flex flex-col items-center justify-center relative">
        
        {activeTab === 'struktur' && (
          <div className="w-full flex flex-col md:flex-row gap-8 items-center justify-center h-full">
            <div className="relative w-64 h-80 bg-sky-900/30 rounded-2xl flex items-center justify-center border border-slate-700">
               {/* Plant Visual */}
               <div className="absolute w-2 h-40 bg-green-700 bottom-10 rounded-full" />
               <Flower className="absolute top-10 text-pink-500 w-16 h-16" />
               <Leaf className="absolute top-32 left-10 text-emerald-500 w-12 h-12 -rotate-45" />
               <Leaf className="absolute top-40 right-10 text-emerald-500 w-12 h-12 rotate-45" />
               <Apple className="absolute top-24 right-14 text-red-500 w-10 h-10" />
               <div className="absolute bottom-4 text-amber-700 font-bold tracking-widest text-xl">/\/\/\</div>

               {plantParts.map(part => (
                 <button
                   key={part.id}
                   onClick={() => setSelectedPart(part.id)}
                   className="absolute w-8 h-8 -ml-4 -mt-4 rounded-full bg-white/10 hover:bg-white/30 border-2 border-white/50 backdrop-blur-sm z-10 transition-all flex items-center justify-center cursor-pointer"
                   style={{ top: part.top, left: part.left }}
                 >
                   <span className="sr-only">{part.bm}</span>
                 </button>
               ))}
            </div>
            <div className="flex-1 space-y-4">
              <h3 className="text-xl font-bold text-emerald-400">Kenal Pasti Bahagian</h3>
              <p className="text-slate-400">Klik pada titik di gambar untuk mengenal pasti bahagian tumbuhan.</p>
              {selectedPart ? (
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="p-4 bg-slate-700 rounded-xl border border-emerald-500">
                  <h4 className="text-2xl font-black text-white">{plantParts.find(p => p.id === selectedPart)?.bm}</h4>
                  <p className="text-emerald-400 font-bold">{plantParts.find(p => p.id === selectedPart)?.en}</p>
                </motion.div>
              ) : (
                <div className="p-4 bg-slate-700/50 rounded-xl border border-slate-600 border-dashed text-slate-500">Sila pilih bahagian...</div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'pertumbuhan' && (
          <div className="w-full flex flex-col md:flex-row gap-8 items-center justify-center">
            <div className="flex-1 space-y-6">
              <div>
                <label className="flex justify-between text-sm font-bold text-blue-400 mb-2">
                  <span className="flex items-center gap-2"><Droplets className="w-4 h-4" /> Air</span>
                  <span>{water}%</span>
                </label>
                <input type="range" min="0" max="100" value={water} onChange={e => setWater(parseInt(e.target.value))} className="w-full accent-blue-500" disabled={growState === 'growing'} />
              </div>
              <div>
                <label className="flex justify-between text-sm font-bold text-yellow-400 mb-2">
                  <span className="flex items-center gap-2"><Sun className="w-4 h-4" /> Cahaya Matahari</span>
                  <span>{light}%</span>
                </label>
                <input type="range" min="0" max="100" value={light} onChange={e => setLight(parseInt(e.target.value))} className="w-full accent-yellow-500" disabled={growState === 'growing'} />
              </div>
              
              <button 
                onClick={runGrowthSimulation}
                disabled={growState === 'growing'}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold rounded-xl flex items-center justify-center gap-2"
              >
                {growState === 'growing' ? <RotateCcw className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5" />}
                Jalankan Simulasi
              </button>
            </div>
            
            <div className="w-64 h-80 bg-sky-900/30 rounded-2xl flex flex-col items-center justify-end pb-8 border border-slate-700 relative overflow-hidden">
              <div className="w-full h-16 bg-amber-900/50 absolute bottom-0" />
              <AnimatePresence mode="wait">
                {growState === 'idle' && (
                  <motion.div key="seed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <div className="w-4 h-4 bg-amber-700 rounded-full mb-4 relative z-10" />
                  </motion.div>
                )}
                {growState === 'growing' && (
                  <motion.div key="grow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="relative z-10">
                    <Sprout className="w-12 h-12 text-emerald-500 animate-bounce" />
                  </motion.div>
                )}
                {growState === 'done' && (
                  <motion.div key="done" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative z-10 flex flex-col items-center">
                    {health === 'mati' ? (
                      <div className="w-2 h-12 bg-stone-700 rounded-full -mb-2" />
                    ) : health === 'layu' ? (
                      <div className="text-yellow-600 flex flex-col items-center">
                        <Leaf className="w-12 h-12 rotate-45 opacity-50" />
                        <div className="w-2 h-24 bg-yellow-800 rounded-full -mb-2" />
                      </div>
                    ) : health === 'normal' ? (
                      <div className="text-emerald-500 flex flex-col items-center">
                        <Sprout className="w-20 h-20" />
                        <div className="w-3 h-24 bg-green-700 rounded-full -mb-2" />
                      </div>
                    ) : (
                      <div className="text-emerald-400 flex flex-col items-center">
                        <Flower className="w-24 h-24 text-pink-500" />
                        <div className="flex gap-4">
                          <Leaf className="w-10 h-10 -rotate-45" />
                          <Leaf className="w-10 h-10 rotate-45" />
                        </div>
                        <div className="w-4 h-32 bg-green-600 rounded-full -mb-2" />
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
              {growState === 'done' && (
                <div className="absolute top-4 bg-black/50 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white">
                  {health}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'fotosintesis' && (
          <div className="w-full flex flex-col items-center">
            <div className="flex gap-4 mb-8">
              <button onClick={() => setPhotoSun(!photoSun)} className={`px-4 py-2 rounded-xl flex items-center gap-2 font-bold ${photoSun ? 'bg-yellow-500 text-yellow-900' : 'bg-slate-700 text-slate-400'}`}>
                <Sun className="w-5 h-5" /> Matahari {photoSun ? 'ON' : 'OFF'}
              </button>
              <button onClick={() => setPhotoWater(!photoWater)} className={`px-4 py-2 rounded-xl flex items-center gap-2 font-bold ${photoWater ? 'bg-blue-500 text-blue-900' : 'bg-slate-700 text-slate-400'}`}>
                <Droplets className="w-5 h-5" /> Air {photoWater ? 'ON' : 'OFF'}
              </button>
            </div>

            <div className="relative w-80 h-80 bg-sky-900/30 rounded-full flex items-center justify-center border-4 border-slate-700 overflow-hidden">
               <Leaf className={`w-32 h-32 transition-colors duration-1000 ${photoSun && photoWater ? 'text-emerald-400' : 'text-emerald-800'}`} />
               
               {/* Animations */}
               <AnimatePresence>
                 {photoSun && (
                   <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute top-4 right-8 text-yellow-400 flex flex-col items-center">
                     <Sun className="w-12 h-12 animate-spin-slow" />
                     <span className="text-xs font-bold">Cahaya</span>
                   </motion.div>
                 )}
                 {photoWater && (
                   <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="absolute bottom-4 text-blue-400 flex flex-col items-center">
                     <Droplets className="w-10 h-10 animate-bounce" />
                     <span className="text-xs font-bold">Air</span>
                   </motion.div>
                 )}
                 {photoSun && photoWater && (
                   <>
                     <motion.div 
                       initial={{ opacity: 0, x: -50 }} animate={{ opacity: [0, 1, 0], x: 50 }} transition={{ repeat: Infinity, duration: 2 }}
                       className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-1 text-slate-300 text-sm font-bold"
                     >
                       <Wind className="w-4 h-4" /> Karbon Dioksida
                     </motion.div>
                     <motion.div 
                       initial={{ opacity: 0, x: -20 }} animate={{ opacity: [0, 1, 0], x: 50 }} transition={{ repeat: Infinity, duration: 2, delay: 1 }}
                       className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1 text-cyan-300 text-sm font-bold"
                     >
                       <Wind className="w-4 h-4" /> Oksigen
                     </motion.div>
                   </>
                 )}
               </AnimatePresence>
            </div>
            
            {photoSun && photoWater ? (
              <p className="mt-6 text-emerald-400 font-bold flex items-center gap-2"><CheckCircle2 /> Fotosintesis Berjalan Lanchar</p>
            ) : (
              <p className="mt-6 text-slate-400 font-medium">Fotosintesis memerlukan Cahaya dan Air.</p>
            )}
          </div>
        )}

        {activeTab === 'kitaran' && (
          <div className="w-full flex flex-col items-center">
             <div className="flex flex-wrap justify-center gap-4 mb-12">
               {stages.map((stage, idx) => (
                 <div key={idx} className="flex items-center gap-4">
                   <button 
                     onClick={() => setCycleStage(idx)}
                     className={`w-12 h-12 rounded-full font-black flex items-center justify-center transition-colors ${cycleStage === idx ? 'bg-emerald-500 text-white scale-110 shadow-lg shadow-emerald-500/50' : cycleStage > idx ? 'bg-emerald-900 text-emerald-400' : 'bg-slate-700 text-slate-400'}`}
                   >
                     {idx + 1}
                   </button>
                   {idx < stages.length - 1 && <div className={`h-1 w-8 ${cycleStage > idx ? 'bg-emerald-500' : 'bg-slate-700'}`} />}
                 </div>
               ))}
             </div>

             <div className="text-center p-8 bg-slate-700/30 rounded-2xl border border-slate-600 min-w-[300px]">
                <h3 className="text-3xl font-black text-emerald-400 mb-6">{stages[cycleStage]}</h3>
                <div className="flex justify-center items-end h-32">
                   {cycleStage === 0 && <div className="w-6 h-4 bg-amber-700 rounded-full" />}
                   {cycleStage === 1 && <Sprout className="w-12 h-12 text-emerald-400" />}
                   {cycleStage === 2 && <div className="flex flex-col items-center"><Leaf className="w-10 h-10 text-emerald-500" /><div className="w-2 h-12 bg-green-700" /></div>}
                   {cycleStage === 3 && <div className="flex flex-col items-center"><Leaf className="w-16 h-16 text-emerald-500" /><div className="w-4 h-20 bg-green-700" /></div>}
                   {cycleStage === 4 && <div className="flex flex-col items-center"><Flower className="w-20 h-20 text-pink-500" /><div className="w-4 h-20 bg-green-700" /></div>}
                   {cycleStage === 5 && <div className="flex flex-col items-center relative"><Apple className="w-20 h-20 text-red-500 z-10" /><Leaf className="w-16 h-16 text-emerald-500 absolute -bottom-4" /><div className="w-4 h-20 bg-green-700 mt-4" /></div>}
                </div>
             </div>
             
             <div className="mt-8 flex gap-4">
               <button onClick={() => setCycleStage(Math.max(0, cycleStage - 1))} disabled={cycleStage === 0} className="px-6 py-2 bg-slate-700 hover:bg-slate-600 disabled:opacity-50 rounded-xl font-bold">Sebelum</button>
               <button onClick={() => setCycleStage(Math.min(stages.length - 1, cycleStage + 1))} disabled={cycleStage === stages.length - 1} className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 rounded-xl font-bold">Seterusnya</button>
             </div>
          </div>
        )}

      </div>
    </div>
  );
}
