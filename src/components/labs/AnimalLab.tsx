import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PawPrint, Bone, Leaf, Fish, Bird, Bug, CheckCircle2, XCircle, ArrowRight, Home } from 'lucide-react';
import { useStore } from '../../store/useStore';

export default function AnimalLab({ labData }: { labData: any }) {
  const { language, addXP } = useStore();
  const [activeTab, setActiveTab] = useState<'diet' | 'habitat' | 'rantai' | 'kitaran'>('diet');

  // Tab 1: Diet (Pengelasan)
  const [dietAnimals, setDietAnimals] = useState([
    { id: 1, name: 'Singa', diet: 'karnivor', icon: PawPrint, placed: null },
    { id: 2, name: 'Lembu', diet: 'herbivor', icon: Bone, placed: null }, // Using bone roughly as generic icon here, let's use pawprint
    { id: 3, name: 'Ayam', diet: 'omnivor', icon: Bird, placed: null },
    { id: 4, name: 'Buaya', diet: 'karnivor', icon: Fish, placed: null },
  ]);

  const handleDietDrop = (animalId: number, category: string) => {
    setDietAnimals(prev => prev.map(a => {
      if (a.id === animalId) {
        if (a.diet === category) {
           addXP(10);
           return { ...a, placed: category };
        }
      }
      return a;
    }));
  };

  // Tab 2: Habitat
  const habitats = [
    { id: 'darat', name: 'Darat', color: 'bg-emerald-900/50 border-emerald-700' },
    { id: 'air', name: 'Air', color: 'bg-blue-900/50 border-blue-700' },
  ];
  
  const [habitatAnimals, setHabitatAnimals] = useState([
    { id: 1, name: 'Ikan', habitat: 'air', icon: Fish, placed: null },
    { id: 2, name: 'Kucing', habitat: 'darat', icon: PawPrint, placed: null },
    { id: 3, name: 'Helang', habitat: 'darat', icon: Bird, placed: null },
  ]);

  const handleHabitatDrop = (animalId: number, hab: string) => {
    setHabitatAnimals(prev => prev.map(a => {
      if (a.id === animalId) {
        if (a.habitat === hab) {
           addXP(10);
           return { ...a, placed: hab };
        }
      }
      return a;
    }));
  };

  // Tab 3: Rantai Makanan
  const chainOptions = [
    { id: 'plant', name: 'Rumput', type: 'pengeluar', icon: Leaf, color: 'text-emerald-500' },
    { id: 'herb', name: 'Belalang', type: 'pengguna1', icon: Bug, color: 'text-amber-500' },
    { id: 'carn', name: 'Burung', type: 'pengguna2', icon: Bird, color: 'text-blue-500' },
  ];
  const [chain, setChain] = useState<(typeof chainOptions[0] | null)[]>([null, null, null]);

  const addToChain = (index: number, option: typeof chainOptions[0]) => {
    const newChain = [...chain];
    newChain[index] = option;
    setChain(newChain);
    
    // Check if correct
    if (newChain[0]?.type === 'pengeluar' && newChain[1]?.type === 'pengguna1' && newChain[2]?.type === 'pengguna2') {
      addXP(50);
    }
  };

  // Tab 4: Kitar Hidup Katak
  const [cycleStage, setCycleStage] = useState(0);
  const stages = ['Telur', 'Berudu', 'Anak Katak', 'Katak Dewasa'];

  return (
    <div className="flex flex-col items-center p-4 sm:p-8 bg-slate-900 text-white w-full pb-20">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black mb-2">{language === 'bm' ? labData.title_bm : labData.title_en}</h2>
        <p className="text-slate-400 font-medium">{language === 'bm' ? labData.description_bm : labData.description_en}</p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {[
          { id: 'diet', label: 'Diet & Kelas' },
          { id: 'habitat', label: 'Habitat' },
          { id: 'rantai', label: 'Rantai Makanan' },
          { id: 'kitaran', label: 'Kitar Hidup' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 rounded-xl font-bold transition-colors ${activeTab === tab.id ? 'bg-orange-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="w-full max-w-4xl bg-slate-800 rounded-3xl border border-slate-700 p-8 min-h-[400px] flex flex-col items-center justify-center">
        
        {activeTab === 'diet' && (
          <div className="w-full">
            <h3 className="text-xl font-bold text-orange-400 mb-6 text-center">Kelaskan Haiwan Mengikut Diet</h3>
            
            <div className="flex justify-center gap-4 mb-12">
              {dietAnimals.filter(a => !a.placed).map(animal => (
                <div key={`top-${animal.id}`} className="p-4 bg-slate-700 rounded-xl flex flex-col items-center gap-2 border border-slate-600 cursor-pointer hover:bg-slate-600">
                  <animal.icon className="w-8 h-8 text-slate-300" />
                  <span className="font-bold">{animal.name}</span>
                </div>
              ))}
              {dietAnimals.filter(a => !a.placed).length === 0 && (
                <p className="text-emerald-400 font-bold flex items-center gap-2"><CheckCircle2 /> Selesai!</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {['karnivor', 'herbivor', 'omnivor'].map(category => (
                <div key={category} className="p-6 bg-slate-900/50 rounded-2xl border-2 border-dashed border-slate-600 min-h-[150px] relative">
                  <h4 className="text-center font-black text-slate-400 uppercase tracking-wider mb-4">{category}</h4>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {dietAnimals.filter(a => a.placed === category).map(animal => (
                      <div key={`placed-${category}-${animal.id}`} className="p-2 bg-slate-700 rounded-lg flex items-center gap-2 text-sm font-bold">
                        <animal.icon className="w-4 h-4 text-orange-400" /> {animal.name}
                      </div>
                    ))}
                  </div>
                  
                  {/* Simulate Drop Zones with Click for this simple interface */}
                  <div className="mt-4 flex flex-wrap gap-2 justify-center">
                    {dietAnimals.filter(a => !a.placed).map(animal => (
                      <button 
                        key={`btn-${category}-${animal.id}`}
                        onClick={() => handleDietDrop(animal.id, category)}
                        className="px-3 py-1 bg-slate-800 hover:bg-orange-900/30 text-xs rounded-full text-slate-400 transition-colors"
                      >
                        Letak {animal.name}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'habitat' && (
          <div className="w-full">
            <h3 className="text-xl font-bold text-sky-400 mb-6 text-center">Padankan Haiwan dengan Habitat</h3>
            
            <div className="flex justify-center gap-4 mb-12">
              {habitatAnimals.filter(a => !a.placed).map(animal => (
                <div key={`top-hab-${animal.id}`} className="p-4 bg-slate-700 rounded-xl flex flex-col items-center gap-2 border border-slate-600">
                  <animal.icon className="w-8 h-8 text-slate-300" />
                  <span className="font-bold">{animal.name}</span>
                </div>
              ))}
              {habitatAnimals.filter(a => !a.placed).length === 0 && (
                <p className="text-emerald-400 font-bold flex items-center gap-2"><CheckCircle2 /> Selesai!</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {habitats.map(hab => (
                <div key={hab.id} className={`p-6 rounded-2xl border-2 ${hab.color} min-h-[150px] relative`}>
                  <h4 className="text-center font-black text-white uppercase tracking-wider mb-4 flex items-center justify-center gap-2">
                    <Home className="w-5 h-5" /> Habitat {hab.name}
                  </h4>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {habitatAnimals.filter(a => a.placed === hab.id).map(animal => (
                      <div key={`placed-hab-${hab.id}-${animal.id}`} className="p-2 bg-slate-800 rounded-lg flex items-center gap-2 text-sm font-bold">
                        <animal.icon className="w-4 h-4 text-white" /> {animal.name}
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-4 flex flex-wrap gap-2 justify-center">
                    {habitatAnimals.filter(a => !a.placed).map(animal => (
                      <button 
                        key={`btn-hab-${hab.id}-${animal.id}`}
                        onClick={() => handleHabitatDrop(animal.id, hab.id)}
                        className="px-3 py-1 bg-black/30 hover:bg-black/50 text-xs rounded-full text-white transition-colors"
                      >
                        Letak {animal.name}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'rantai' && (
          <div className="w-full flex flex-col items-center">
            <h3 className="text-xl font-bold text-amber-400 mb-8 text-center">Bina Rantai Makanan</h3>
            
            <div className="flex items-center gap-4 mb-12 bg-slate-900/50 p-6 rounded-2xl border border-slate-700 w-full justify-center overflow-x-auto">
              {[0, 1, 2].map((index) => (
                <React.Fragment key={index}>
                  <div className="w-32 h-32 bg-slate-800 rounded-xl border-2 border-dashed border-slate-600 flex flex-col items-center justify-center p-2 relative">
                    {chain[index] ? (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex flex-col items-center">
                         {React.createElement(chain[index]!.icon, { className: `w-12 h-12 mb-2 ${chain[index]!.color}` })}
                         <span className="font-bold text-sm text-center">{chain[index]!.name}</span>
                         <button onClick={() => { const nc = [...chain]; nc[index] = null; setChain(nc); }} className="absolute -top-2 -right-2 bg-red-500 rounded-full p-1"><XCircle className="w-4 h-4" /></button>
                      </motion.div>
                    ) : (
                      <span className="text-slate-500 font-bold text-sm text-center">
                        {index === 0 ? 'Pengeluar' : `Pengguna ${index}`}
                      </span>
                    )}
                  </div>
                  {index < 2 && <ArrowRight className="w-8 h-8 text-slate-600 shrink-0" />}
                </React.Fragment>
              ))}
            </div>

            <div className="flex gap-4">
              {chainOptions.map(opt => (
                <button 
                  key={opt.id}
                  onClick={() => {
                    const emptyIndex = chain.findIndex(c => c === null);
                    if (emptyIndex !== -1) addToChain(emptyIndex, opt);
                  }}
                  disabled={chain.some(c => c?.id === opt.id) || !chain.includes(null)}
                  className="p-4 bg-slate-700 hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl flex flex-col items-center gap-2 transition-colors border border-slate-600"
                >
                  <opt.icon className={`w-8 h-8 ${opt.color}`} />
                  <span className="font-bold text-sm">{opt.name}</span>
                </button>
              ))}
            </div>
            
            {chain[0]?.type === 'pengeluar' && chain[1]?.type === 'pengguna1' && chain[2]?.type === 'pengguna2' && (
              <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-8 text-emerald-400 font-bold flex items-center gap-2 text-lg">
                <CheckCircle2 className="w-6 h-6" /> Rantai Makanan Tepat!
              </motion.p>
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
                     className={`w-12 h-12 rounded-full font-black flex items-center justify-center transition-colors ${cycleStage === idx ? 'bg-orange-500 text-white scale-110 shadow-lg shadow-orange-500/50' : cycleStage > idx ? 'bg-orange-900 text-orange-400' : 'bg-slate-700 text-slate-400'}`}
                   >
                     {idx + 1}
                   </button>
                   {idx < stages.length - 1 && <div className={`h-1 w-8 ${cycleStage > idx ? 'bg-orange-500' : 'bg-slate-700'}`} />}
                 </div>
               ))}
             </div>

             <div className="text-center p-8 bg-slate-700/30 rounded-2xl border border-slate-600 min-w-[300px]">
                <h3 className="text-3xl font-black text-orange-400 mb-6">{stages[cycleStage]}</h3>
                <div className="flex justify-center items-end h-32">
                   {cycleStage === 0 && <div className="flex gap-1"><div className="w-4 h-4 bg-slate-400 rounded-full" /><div className="w-4 h-4 bg-slate-400 rounded-full" /><div className="w-4 h-4 bg-slate-400 rounded-full" /></div>}
                   {cycleStage === 1 && <Fish className="w-16 h-16 text-slate-400" />}
                   {cycleStage === 2 && <div className="flex"><Fish className="w-16 h-16 text-emerald-600" /><PawPrint className="w-6 h-6 text-emerald-600 -ml-4 mt-8" /></div>}
                   {cycleStage === 3 && <Bug className="w-24 h-24 text-emerald-500" />} {/* Using bug icon loosely for frog adult */}
                </div>
             </div>
             
             <div className="mt-8 flex gap-4">
               <button onClick={() => setCycleStage(Math.max(0, cycleStage - 1))} disabled={cycleStage === 0} className="px-6 py-2 bg-slate-700 hover:bg-slate-600 disabled:opacity-50 rounded-xl font-bold">Sebelum</button>
               <button onClick={() => setCycleStage(Math.min(stages.length - 1, cycleStage + 1))} disabled={cycleStage === stages.length - 1} className="px-6 py-2 bg-orange-600 hover:bg-orange-500 disabled:opacity-50 rounded-xl font-bold">Seterusnya</button>
             </div>
          </div>
        )}

      </div>
    </div>
  );
}
