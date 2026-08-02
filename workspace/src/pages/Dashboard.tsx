import React, { useEffect, useState } from 'react';
import { useStore } from '../store/useStore';
import { fetchAllData } from '../data/db';
import { LearningObject } from '../types';
import { Award, Target, Clock, Zap, BookOpen, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { progress, language } = useStore();
  const [stats, setStats] = useState({ totalObjects: 0, mcq: 0, kbat: 0 });

  useEffect(() => {
    fetchAllData().then(data => {
      setStats({
        totalObjects: data.length,
        mcq: data.filter(d => d.tags.includes('mcq')).length,
        kbat: data.filter(d => d.tags.includes('kbat')).length
      });
    });
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Welcome Hero */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
          <BookOpen className="w-64 h-64" />
        </div>
        <div className="relative z-10">
          <h1 className="text-3xl md:text-4xl font-black text-slate-800 dark:text-white mb-2 tracking-tight">
            {language === 'bm' ? 'Selamat Kembali, Pelajar Pintar!' : 'Welcome Back, Bright Scholar!'}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg mb-8 max-w-2xl">
            {language === 'bm' 
              ? 'Teruskan pembelajaran anda. Anda sedang membina masa depan yang hebat!' 
              : 'Continue your learning journey. You are building a great future!'}
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Link to="/learn" className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-md shadow-indigo-200 dark:shadow-none flex items-center gap-2">
              <Zap className="w-5 h-5" />
              {language === 'bm' ? 'Mula Belajar' : 'Start Learning'}
            </Link>
          </div>
        </div>
      </div>

      {/* Progress Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/50 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-800 dark:text-white">{progress.completedActivities.length}</div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wide">Aktiviti Selesai</div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/50 rounded-xl flex items-center justify-center text-amber-600 dark:text-amber-400">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-800 dark:text-white">Tahap {progress.level}</div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wide">{progress.xp} XP Terkumpul</div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-800 dark:text-white">{progress.dailyStreak}</div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wide">Hari Berturut-turut</div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/50 rounded-xl flex items-center justify-center text-purple-600 dark:text-purple-400">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-800 dark:text-white">{progress.timeSpentMinutes}</div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wide">Minit Belajar</div>
          </div>
        </div>
      </div>

      {/* Recommended / DB Stats */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700">
        <h2 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Statistik Pangkalan Data (Offline)</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl text-center border border-slate-100 dark:border-slate-800">
            <div className="text-3xl font-black text-slate-700 dark:text-slate-300 mb-1">{stats.totalObjects}</div>
            <div className="text-xs font-semibold text-slate-500">Learning Objects</div>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl text-center border border-slate-100 dark:border-slate-800">
            <div className="text-3xl font-black text-slate-700 dark:text-slate-300 mb-1">{stats.mcq}</div>
            <div className="text-xs font-semibold text-slate-500">Soalan MCQ</div>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl text-center border border-slate-100 dark:border-slate-800">
            <div className="text-3xl font-black text-slate-700 dark:text-slate-300 mb-1">{stats.kbat}</div>
            <div className="text-xs font-semibold text-slate-500">Soalan KBAT</div>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl text-center border border-slate-100 dark:border-slate-800">
            <div className="text-3xl font-black text-slate-700 dark:text-slate-300 mb-1">1-6</div>
            <div className="text-xs font-semibold text-slate-500">Tahun KSSR Semakan</div>
          </div>
        </div>
      </div>
    </div>
  );
}
