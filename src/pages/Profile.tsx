import React from 'react';
import { useStore } from '../store/useStore';
import { User, Award, Zap, Clock, Shield } from 'lucide-react';
import { motion } from 'motion/react';

export default function Profile() {
  const { role, setRole, progress, language, reducedMotion } = useStore();

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div variants={reducedMotion ? {} : container} initial="hidden" animate="show" className="max-w-4xl mx-auto space-y-8 pb-12">
      <motion.h1 variants={reducedMotion ? {} : item} className="text-4xl font-black text-slate-800 dark:text-white mb-6">
        {language === 'bm' ? 'Profil Pengguna' : 'User Profile'}
      </motion.h1>

      <motion.div variants={reducedMotion ? {} : item} className="bg-white dark:bg-slate-800 rounded-[2rem] p-8 md:p-12 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row gap-8 items-center md:items-start relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 dark:bg-indigo-900/10 rounded-full blur-3xl -z-10" />
        
        <div className="relative">
          <div className="w-40 h-40 bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/50 dark:to-purple-900/50 rounded-full flex items-center justify-center shrink-0 border-8 border-white dark:border-slate-800 shadow-xl z-10 relative">
            <User className="w-20 h-20 text-indigo-600 dark:text-indigo-400" />
          </div>
          <motion.div 
            animate={reducedMotion ? {} : { rotate: 360 }} 
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            className="absolute inset-0 rounded-full border-2 border-dashed border-indigo-200 dark:border-indigo-700/50 scale-110" 
          />
        </div>
        
        <div className="flex-1 text-center md:text-left z-10 mt-4 md:mt-0">
          <h2 className="text-3xl font-black text-slate-800 dark:text-white mb-2">Pelajar Pintar</h2>
          <p className="text-slate-500 dark:text-slate-400 font-bold mb-8 text-lg">
            KSSR Sains • Tahap {progress.level}
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <div className="px-5 py-3 bg-slate-50 dark:bg-slate-900/80 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center gap-3 shadow-sm">
              <Zap className="w-6 h-6 text-amber-500" />
              <span className="font-black text-slate-700 dark:text-slate-300 text-lg">{progress.xp} XP</span>
            </div>
            <div className="px-5 py-3 bg-slate-50 dark:bg-slate-900/80 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center gap-3 shadow-sm">
              <Award className="w-6 h-6 text-emerald-500" />
              <span className="font-black text-slate-700 dark:text-slate-300 text-lg">{progress.coins} Coins</span>
            </div>
            <div className="px-5 py-3 bg-slate-50 dark:bg-slate-900/80 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center gap-3 shadow-sm">
              <Clock className="w-6 h-6 text-blue-500" />
              <span className="font-black text-slate-700 dark:text-slate-300 text-lg">{progress.timeSpentMinutes} min</span>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div variants={reducedMotion ? {} : item} className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-sm">
        <h3 className="text-2xl font-black text-slate-800 dark:text-white mb-6 flex items-center gap-3">
          <Shield className="w-7 h-7 text-indigo-500" />
          {language === 'bm' ? 'Peranan Pengguna' : 'User Role'}
        </h3>
        
        <div className="flex flex-wrap gap-4">
          <button 
            onClick={() => setRole('murid')}
            className={`px-8 py-4 rounded-2xl font-black transition-all ${
              role === 'murid' 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-none scale-105' 
                : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
            }`}
          >
            Murid
          </button>
          <button 
            onClick={() => setRole('guru')}
            className={`px-8 py-4 rounded-2xl font-black transition-all ${
              role === 'guru' 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-none scale-105' 
                : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
            }`}
          >
            Guru
          </button>
          <button 
            onClick={() => setRole('ibubapa')}
            className={`px-8 py-4 rounded-2xl font-black transition-all ${
              role === 'ibubapa' 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-none scale-105' 
                : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
            }`}
          >
            Ibu Bapa
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
