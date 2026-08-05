import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../store/useStore';
import { mockLabs } from '../data/mockLabs';
import { 
  Zap, Magnet, Leaf, PawPrint, Globe, CloudRain, 
  Beaker, Move, ThermometerSun, Lightbulb, Play, X
} from 'lucide-react';
import CircuitLab from '../components/labs/CircuitLab';
import MagnetLab from '../components/labs/MagnetLab';
import SolarSystemLab from '../components/labs/SolarSystemLab';
import WaterCycleLab from '../components/labs/WaterCycleLab';
import MixturesLab from '../components/labs/MixturesLab';
import ForcesLab from '../components/labs/ForcesLab';
import HeatLab from '../components/labs/HeatLab';
import StemChallengeLab from '../components/labs/StemChallengeLab';
import PlantLab from '../components/labs/PlantLab';
import AnimalLab from '../components/labs/AnimalLab';
import HumanBodyLab from '../components/labs/HumanBodyLab';

const iconMap: Record<string, React.ElementType> = {
  Zap, Magnet, Leaf, PawPrint, Globe, CloudRain, 
  Beaker, Move, ThermometerSun, Lightbulb
};

export default function VirtualLab() {
  const { language, reducedMotion } = useStore();
  const [activeLab, setActiveLab] = useState<string | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 300, damping: 24 } }
  };

  const currentLab = mockLabs.find(l => l.id === activeLab);

  if (activeLab && currentLab) {
    return (
      <div className="flex flex-col bg-slate-900 rounded-3xl relative min-h-[100vh] sm:min-h-[80vh] w-full overflow-hidden pb-16">
        <div className="absolute top-4 right-4 z-50">
          <button 
            onClick={() => setActiveLab(null)}
            className="p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
                {activeLab === 'lab-1' ? (
          <CircuitLab labData={currentLab} />
        ) : activeLab === 'lab-2' ? (
          <MagnetLab labData={currentLab} />
        ) : activeLab === 'lab-3' ? (
          <PlantLab labData={currentLab} />
        ) : activeLab === 'lab-4' ? (
          <AnimalLab labData={currentLab} />
        ) : activeLab === 'lab-5' ? (
          <SolarSystemLab labData={currentLab} />
        ) : activeLab === 'lab-6' ? (
          <WaterCycleLab labData={currentLab} />
        ) : activeLab === 'lab-7' ? (
          <MixturesLab labData={currentLab} />
        ) : activeLab === 'lab-8' ? (
          <ForcesLab labData={currentLab} />
        ) : activeLab === 'lab-9' ? (
          <HeatLab labData={currentLab} />
        ) : activeLab === 'lab-10' ? (
          <StemChallengeLab labData={currentLab} />
        ) : activeLab === 'lab-11' ? (
          <HumanBodyLab labData={currentLab} />
        ) : (
          <div className="flex items-center justify-center h-full text-white">Lab Not Found</div>
        )}
      </div>
    );
  }

  return (
    <motion.div 
      variants={reducedMotion ? {} : containerVariants}
      initial="hidden"
      animate="show"
      className="max-w-6xl mx-auto space-y-8 pb-12"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-800 dark:text-white flex items-center gap-3">
            <Beaker className="w-8 h-8 text-indigo-500" />
            {language === 'bm' ? 'Makmal Sains Maya' : 'Virtual Science Lab'}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">
            {language === 'bm' 
              ? 'Teroka konsep sains melalui simulasi interaktif.' 
              : 'Explore science concepts through interactive simulations.'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {mockLabs.map((lab) => {
          const IconComponent = iconMap[lab.icon] || Beaker;
          return (
            <motion.div 
              key={`vlab-${lab.id}`} 
              variants={reducedMotion ? {} : itemVariants} 
              className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow group flex flex-col"
            >
              <div className={`${lab.color} p-8 flex items-center justify-center relative overflow-hidden h-40 shrink-0`}>
                <div className="absolute inset-0 bg-black/10"></div>
                <IconComponent className="w-20 h-20 text-white relative z-10 drop-shadow-md group-hover:scale-110 transition-transform duration-300" />
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-black text-slate-800 dark:text-white mb-2">
                  {language === 'bm' ? lab.title_bm : lab.title_en}
                </h3>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-6 flex-1">
                  {language === 'bm' ? lab.description_bm : lab.description_en}
                </p>
                <button 
                  onClick={() => setActiveLab(lab.id)}
                  className="w-full py-3 bg-slate-100 dark:bg-slate-900/50 hover:bg-indigo-50 dark:hover:bg-indigo-900/40 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-300 font-bold rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  <Play className="w-5 h-5 fill-current" />
                  {language === 'bm' ? 'Mula Eksperimen' : 'Start Experiment'}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
