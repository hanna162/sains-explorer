import React, { useEffect, useState } from 'react';
import { useStore } from '../store/useStore';
import { fetchAllData } from '../data/db';
import { Award, Target, Clock, Zap, BookOpen, CheckCircle2, Flame, Trophy, Play, BrainCircuit, AlertCircle, Bot, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { AITutorEngine } from '../utils/aiTutorEngine';

export default function Dashboard() {
  const { progress, language, reducedMotion } = useStore();
  const [stats, setStats] = useState({ totalObjects: 0, mcq: 0, kbat: 0 });
  const [weakTopics, setWeakTopics] = useState<string[]>([]);

  useEffect(() => {
    fetchAllData().then(data => {
      setStats({
        totalObjects: data.length,
        mcq: data.filter(d => d.tags?.includes('mcq')).length,
        kbat: data.filter(d => d.tags?.includes('kbat')).length
      });
    });
    
    if (progress.topicStats) {
      setWeakTopics(AITutorEngine.analyzeWeakness(progress.topicStats));
    }
  }, [progress.topicStats]);

  const xpForNextLevel = progress.level * 100;
  const xpProgress = (progress.xp % xpForNextLevel) / xpForNextLevel * 100;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div 
      variants={reducedMotion ? {} : containerVariants}
      initial="hidden"
      animate="show"
      className="max-w-6xl mx-auto space-y-8 pb-12"
    >
      {/* Welcome Hero */}
      <motion.div variants={reducedMotion ? {} : itemVariants} className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-[2rem] p-8 md:p-12 shadow-xl shadow-indigo-200/50 dark:shadow-none relative overflow-hidden text-white">
        <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
          <BookOpen className="w-64 h-64" />
        </div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10">
          <motion.div 
            initial={reducedMotion ? {} : { opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-md border border-white/20 mb-6 text-sm font-black tracking-wide uppercase"
          >
            <Trophy className="w-4 h-4 text-yellow-300" />
            Science Explorer Rank: {progress.level < 5 ? 'Novice' : progress.level < 10 ? 'Adept' : 'Master'}
          </motion.div>
          
          <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight leading-tight">
            {language === 'bm' ? 'Selamat Kembali, Pelajar Pintar!' : 'Welcome Back, Bright Scholar!'}
          </h1>
          <p className="text-indigo-100 text-lg md:text-xl mb-10 max-w-2xl font-medium leading-relaxed">
            {language === 'bm' 
              ? 'Teruskan pembelajaran anda. Anda sedang membina masa depan yang hebat!' 
              : 'Continue your learning journey. You are building a great future!'}
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Link to="/learn" className="px-8 py-4 bg-white text-indigo-700 font-black rounded-2xl transition-transform hover:scale-105 active:scale-95 shadow-lg flex items-center gap-3">
              <Play className="w-5 h-5 fill-current" />
              {language === 'bm' ? 'Mula Belajar' : 'Start Learning'}
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Adaptive Learning Section (AI Tutor Recommendation) */}
      {weakTopics.length > 0 && (
        <motion.div variants={reducedMotion ? {} : itemVariants} className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-3xl p-6 md:p-8 border border-amber-200 dark:border-amber-800 shadow-sm relative overflow-hidden">
          <div className="absolute -right-4 -bottom-4 opacity-10">
            <BrainCircuit className="w-32 h-32" />
          </div>
          <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start md:items-center">
            <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/50 rounded-2xl flex items-center justify-center shrink-0">
              <Bot className="w-8 h-8 text-amber-600 dark:text-amber-400" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-black text-amber-900 dark:text-amber-100 mb-2 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                {language === 'bm' ? 'Cadangan AI Tutor: Fokus Topik' : 'AI Tutor Recommendation: Focus Topics'}
              </h2>
              <p className="text-amber-800 dark:text-amber-200/80 font-medium mb-4">
                {language === 'bm' 
                  ? 'Saya perhatikan anda perlukan sedikit latihan dalam topik ini. Mari cuba lagi!' 
                  : 'I noticed you might need some practice on these topics. Let\'s try again!'}
              </p>
              <div className="flex flex-wrap gap-2">
                {weakTopics.slice(0, 3).map(topic => (
                  <Link 
                    key={topic} 
                    to="/learn"
                    className="px-4 py-2 bg-white dark:bg-slate-800 text-amber-700 dark:text-amber-300 text-sm font-bold rounded-xl border border-amber-200 dark:border-amber-700 shadow-sm hover:shadow-md hover:border-amber-300 transition-all flex items-center gap-2"
                  >
                    <AlertCircle className="w-4 h-4" /> {topic}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Gamification Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main XP Progress Circle Card */}
        <motion.div variants={reducedMotion ? {} : itemVariants} className="lg:col-span-1 bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col items-center justify-center relative overflow-hidden">
          <h3 className="font-black text-slate-800 dark:text-white mb-6 w-full text-left text-lg">Next Level Progress</h3>
          <div className="relative w-40 h-40 flex items-center justify-center mb-4">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" className="stroke-slate-100 dark:stroke-slate-700" strokeWidth="8" fill="none" />
              <motion.circle 
                cx="50" cy="50" r="40" 
                className="stroke-indigo-500" 
                strokeWidth="8" fill="none" 
                strokeLinecap="round"
                initial={{ strokeDasharray: "0 251.2" }}
                animate={{ strokeDasharray: `${(xpProgress / 100) * 251.2} 251.2` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-slate-800 dark:text-white">{progress.level}</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Level</span>
            </div>
          </div>
          <div className="text-center w-full mt-2">
            <div className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-1">{progress.xp} / {progress.level * 100} XP</div>
            <div className="text-xs font-semibold text-slate-400">Keep going to reach Level {progress.level + 1}!</div>
          </div>
        </motion.div>

        {/* Gamification Stats */}
        <div className="lg:col-span-2 grid grid-cols-2 gap-4">
          <motion.div variants={reducedMotion ? {} : itemVariants} className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-center">
            <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/50 rounded-2xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-4">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black text-slate-800 dark:text-white mb-1">{progress.completedActivities.length}</div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Aktiviti Selesai</div>
          </motion.div>
          
          <motion.div variants={reducedMotion ? {} : itemVariants} className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-center">
            <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/50 rounded-2xl flex items-center justify-center text-amber-600 dark:text-amber-400 mb-4">
              <Award className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black text-slate-800 dark:text-white mb-1">{progress.achievements.length}</div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Achievements</div>
          </motion.div>

          <motion.div variants={reducedMotion ? {} : itemVariants} className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-center">
            <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/50 rounded-2xl flex items-center justify-center text-orange-600 dark:text-orange-400 mb-4">
              <Flame className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black text-slate-800 dark:text-white mb-1">{progress.dailyStreak}</div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Hari Berturut-turut</div>
          </motion.div>

          <motion.div variants={reducedMotion ? {} : itemVariants} className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-center">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/50 rounded-2xl flex items-center justify-center text-purple-600 dark:text-purple-400 mb-4">
              <Clock className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black text-slate-800 dark:text-white mb-1">{progress.timeSpentMinutes}</div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Minit Belajar</div>
          </motion.div>
        </div>
      </div>

      {/* Recommended / DB Stats */}
      <motion.div variants={reducedMotion ? {} : itemVariants} className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-sm">
        <h2 className="text-xl font-black text-slate-800 dark:text-white mb-6">Statistik Pangkalan Data (Offline)</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-6 bg-slate-50 dark:bg-slate-900/50 rounded-2xl text-center border border-slate-100 dark:border-slate-800">
            <div className="text-4xl font-black text-slate-700 dark:text-slate-300 mb-2">{stats.totalObjects}</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Learning Objects</div>
          </div>
          <div className="p-6 bg-slate-50 dark:bg-slate-900/50 rounded-2xl text-center border border-slate-100 dark:border-slate-800">
            <div className="text-4xl font-black text-slate-700 dark:text-slate-300 mb-2">{stats.mcq}</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Soalan MCQ</div>
          </div>
          <div className="p-6 bg-slate-50 dark:bg-slate-900/50 rounded-2xl text-center border border-slate-100 dark:border-slate-800">
            <div className="text-4xl font-black text-slate-700 dark:text-slate-300 mb-2">{stats.kbat}</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Soalan KBAT</div>
          </div>
          <div className="p-6 bg-slate-50 dark:bg-slate-900/50 rounded-2xl text-center border border-slate-100 dark:border-slate-800">
            <div className="text-4xl font-black text-slate-700 dark:text-slate-300 mb-2">1-6</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tahun KSSR Semakan</div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
