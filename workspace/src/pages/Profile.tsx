import React from 'react';
import { useStore } from '../store/useStore';
import { User, Award, Zap, Clock, Shield } from 'lucide-react';

export default function Profile() {
  const { role, setRole, progress, language } = useStore();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-3xl font-black text-slate-800 dark:text-white mb-6">
        {language === 'bm' ? 'Profil Pengguna' : 'User Profile'}
      </h1>

      <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row gap-8 items-center md:items-start">
        <div className="w-32 h-32 bg-indigo-100 dark:bg-indigo-900/50 rounded-full flex items-center justify-center shrink-0 border-4 border-white dark:border-slate-800 shadow-lg">
          <User className="w-16 h-16 text-indigo-600 dark:text-indigo-400" />
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">Pelajar Pintar</h2>
          <p className="text-slate-500 dark:text-slate-400 mb-6">
            KSSR Sains • Tahap {progress.level}
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <div className="px-4 py-2 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-500" />
              <span className="font-bold text-slate-700 dark:text-slate-300">{progress.xp} XP</span>
            </div>
            <div className="px-4 py-2 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center gap-2">
              <Award className="w-5 h-5 text-emerald-500" />
              <span className="font-bold text-slate-700 dark:text-slate-300">{progress.coins} Coins</span>
            </div>
            <div className="px-4 py-2 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-500" />
              <span className="font-bold text-slate-700 dark:text-slate-300">{progress.timeSpentMinutes} min</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-sm">
        <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
          <Shield className="w-6 h-6 text-indigo-500" />
          {language === 'bm' ? 'Peranan Pengguna' : 'User Role'}
        </h3>
        
        <div className="flex gap-4">
          <button 
            onClick={() => setRole('murid')}
            className={`px-6 py-3 rounded-xl font-bold transition-all ${
              role === 'murid' 
                ? 'bg-indigo-600 text-white shadow-md' 
                : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
            }`}
          >
            Murid
          </button>
          <button 
            onClick={() => setRole('guru')}
            className={`px-6 py-3 rounded-xl font-bold transition-all ${
              role === 'guru' 
                ? 'bg-indigo-600 text-white shadow-md' 
                : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
            }`}
          >
            Guru
          </button>
          <button 
            onClick={() => setRole('ibubapa')}
            className={`px-6 py-3 rounded-xl font-bold transition-all ${
              role === 'ibubapa' 
                ? 'bg-indigo-600 text-white shadow-md' 
                : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
            }`}
          >
            Ibu Bapa
          </button>
        </div>
      </div>
    </div>
  );
}
