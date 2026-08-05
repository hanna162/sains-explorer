import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, Eye, Ear, Heart, Wind, CheckCircle2, Bone, Droplets, Layers } from 'lucide-react';
import { useStore } from '../../store/useStore';
import SvgRenderer from '../SvgRenderer'; // Reuse our robust SVG renderer

export default function HumanBodyLab({ labData }: { labData: any }) {
  const { language, addXP } = useStore();
  const [activeTab, setActiveTab] = useState<'deria' | 'sistem'>('deria');

  // Tab 1: Organ Deria
  const [selectedSense, setSelectedSense] = useState<string | null>(null);
  const senses = [
    { id: 'mata', name: 'Mata', func: 'Penglihatan', icon: 'svg_eye', color: 'text-blue-500' },
    { id: 'telinga', name: 'Telinga', func: 'Pendengaran', icon: 'svg_ear', color: 'text-indigo-500' },
    { id: 'hidung', name: 'Hidung', func: 'Bau', icon: 'svg_nose', color: 'text-orange-500' },
    { id: 'lidah', name: 'Lidah', func: 'Rasa', icon: 'svg_tongue', color: 'text-red-500' },
    { id: 'kulit', name: 'Kulit', func: 'Sentuhan', icon: 'svg_hand', color: 'text-amber-500' },
  ];

  // Tab 2: Sistem Tubuh
  const [activeSystem, setActiveSystem] = useState<string>('pernafasan');
  const systems = [
    { id: 'pernafasan', name: 'Pernafasan', organ: 'Peparu', func: 'Menyerap oksigen', icon: Wind, color: 'text-cyan-400' },
    { id: 'peredaran', name: 'Peredaran Darah', organ: 'Jantung', func: 'Mengepam darah', icon: Heart, color: 'text-rose-500' },
    { id: 'rangka', name: 'Rangka', organ: 'Tulang', func: 'Menyokong tubuh', icon: Bone, color: 'text-slate-200' },
    { id: 'pencernaan', name: 'Pencernaan', organ: 'Perut', func: 'Mencerna makanan', icon: Droplets, color: 'text-amber-400' },
  ];

  return (
    <div className="flex flex-col items-center p-4 sm:p-8 bg-slate-900 text-white w-full pb-20">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black mb-2">{language === 'bm' ? labData.title_bm : labData.title_en}</h2>
        <p className="text-slate-400 font-medium">{language === 'bm' ? labData.description_bm : labData.description_en}</p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {[
          { id: 'deria', label: 'Organ Deria' },
          { id: 'sistem', label: 'Sistem Tubuh' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 rounded-xl font-bold transition-colors ${activeTab === tab.id ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="w-full max-w-4xl bg-slate-800 rounded-3xl border border-slate-700 p-8 min-h-[400px] flex flex-col items-center justify-center">
        
        {activeTab === 'deria' && (
          <div className="w-full flex flex-col items-center">
            <h3 className="text-xl font-bold text-rose-400 mb-8 text-center">Kenal Pasti Organ Deria</h3>
            
            <div className="flex flex-wrap justify-center gap-6 mb-12">
              {senses.map(sense => (
                <button 
                  key={sense.id}
                  onClick={() => { setSelectedSense(sense.id); addXP(5); }}
                  className={`w-24 h-24 rounded-2xl flex flex-col items-center justify-center gap-2 transition-all ${selectedSense === sense.id ? 'bg-rose-900/50 border-2 border-rose-500 scale-110 shadow-lg' : 'bg-slate-700 border border-slate-600 hover:bg-slate-600'}`}
                >
                  <span className="font-bold text-sm text-white">{sense.name}</span>
                </button>
              ))}
            </div>

            <div className="w-full max-w-lg min-h-[250px] p-8 bg-slate-900/50 rounded-3xl border border-slate-700 flex flex-col items-center justify-center text-center">
              {selectedSense ? (
                <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center w-full">
                  <div className="w-32 h-32 mb-6 pointer-events-none">
                    <SvgRenderer svgId={senses.find(s => s.id === selectedSense)!.icon} />
                  </div>
                  <h4 className="text-3xl font-black text-white mb-2">{senses.find(s => s.id === selectedSense)?.name}</h4>
                  <p className="text-rose-400 font-bold text-xl uppercase tracking-widest">{senses.find(s => s.id === selectedSense)?.func}</p>
                </motion.div>
              ) : (
                <p className="text-slate-500 font-bold">Sila pilih organ deria di atas.</p>
              )}
            </div>
          </div>
        )}

        {activeTab === 'sistem' && (
          <div className="w-full flex flex-col md:flex-row gap-8">
            <div className="w-full md:w-1/3 flex flex-col gap-4">
               {systems.map(sys => (
                 <button 
                   key={sys.id}
                   onClick={() => { setActiveSystem(sys.id); addXP(5); }}
                   className={`p-4 rounded-xl flex items-center gap-4 transition-all text-left ${activeSystem === sys.id ? 'bg-rose-900/40 border-2 border-rose-500 shadow-md' : 'bg-slate-700 border border-slate-600 hover:bg-slate-600'}`}
                 >
                   <sys.icon className={`w-8 h-8 ${sys.color}`} />
                   <span className="font-bold text-white">{sys.name}</span>
                 </button>
               ))}
            </div>

            <div className="flex-1 bg-slate-900/50 rounded-3xl border border-slate-700 p-8 flex flex-col items-center justify-center relative overflow-hidden">
               <AnimatePresence mode="wait">
                 <motion.div 
                   key={activeSystem}
                   initial={{ opacity: 0, x: 50 }} 
                   animate={{ opacity: 1, x: 0 }} 
                   exit={{ opacity: 0, x: -50 }}
                   className="flex flex-col items-center text-center w-full"
                 >
                   {React.createElement(systems.find(s => s.id === activeSystem)!.icon, { 
                     className: `w-32 h-32 mb-8 ${systems.find(s => s.id === activeSystem)!.color} ${activeSystem === 'peredaran' ? 'animate-pulse' : activeSystem === 'pernafasan' ? 'animate-bounce' : ''}` 
                   })}
                   
                   <h3 className="text-4xl font-black text-white mb-4">Sistem {systems.find(s => s.id === activeSystem)?.name}</h3>
                   
                   <div className="bg-slate-800 p-4 rounded-xl w-full max-w-sm mb-4 border border-slate-700">
                     <p className="text-sm text-slate-400 font-bold uppercase mb-1">Organ Utama</p>
                     <p className="text-xl text-white font-bold">{systems.find(s => s.id === activeSystem)?.organ}</p>
                   </div>
                   
                   <div className="bg-slate-800 p-4 rounded-xl w-full max-w-sm border border-slate-700">
                     <p className="text-sm text-slate-400 font-bold uppercase mb-1">Fungsi Utama</p>
                     <p className="text-xl text-rose-400 font-bold">{systems.find(s => s.id === activeSystem)?.func}</p>
                   </div>
                 </motion.div>
               </AnimatePresence>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
