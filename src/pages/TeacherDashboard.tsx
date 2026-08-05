import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { Users, Clock, Trophy, Target, TrendingUp, AlertCircle, BookOpen } from 'lucide-react';
import { useStore } from '../store/useStore';
import { getClassStats } from '../data/mockStudents';
import { useTeacherStore } from '../store/useTeacherStore';

export default function TeacherDashboard() {
  const { language, reducedMotion } = useStore();
  const { students } = useTeacherStore();
  const stats = useMemo(() => getClassStats(students), [students]);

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
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-black text-slate-800 dark:text-white">
          {language === 'bm' ? 'Papan Pemuka Guru' : 'Teacher Dashboard'}
        </h1>
        <div className="bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 px-4 py-2 rounded-xl font-bold text-sm">
          {language === 'bm' ? 'Tahun 4 & 5 KSSR Semakan' : 'Year 4 & 5 KSSR'}
        </div>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div variants={reducedMotion ? {} : itemVariants} className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-center relative overflow-hidden">
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400 mb-4">
            <Users className="w-6 h-6" />
          </div>
          <div className="text-4xl font-black text-slate-800 dark:text-white mb-1">{stats.totalStudents}</div>
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center justify-between">
            {language === 'bm' ? 'Jumlah Murid' : 'Total Students'}
            <span className="text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-0.5 rounded-full lowercase font-semibold">{stats.activeStudents} aktif</span>
          </div>
        </motion.div>

        <motion.div variants={reducedMotion ? {} : itemVariants} className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-center">
          <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/50 rounded-2xl flex items-center justify-center text-purple-600 dark:text-purple-400 mb-4">
            <Clock className="w-6 h-6" />
          </div>
          <div className="text-4xl font-black text-slate-800 dark:text-white mb-1">{Math.round(stats.totalTime / 60)}h {stats.totalTime % 60}m</div>
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            {language === 'bm' ? 'Jumlah Masa Belajar' : 'Total Learning Time'}
          </div>
        </motion.div>

        <motion.div variants={reducedMotion ? {} : itemVariants} className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-center">
          <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/50 rounded-2xl flex items-center justify-center text-amber-600 dark:text-amber-400 mb-4">
            <Trophy className="w-6 h-6" />
          </div>
          <div className="text-4xl font-black text-slate-800 dark:text-white mb-1">{stats.totalXP}</div>
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            {language === 'bm' ? 'Jumlah XP Kelas' : 'Total Class XP'}
          </div>
        </motion.div>

        <motion.div variants={reducedMotion ? {} : itemVariants} className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-center">
          <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/50 rounded-2xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-4">
            <Target className="w-6 h-6" />
          </div>
          <div className="text-4xl font-black text-slate-800 dark:text-white mb-1">{stats.averageScore.toFixed(1)}%</div>
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            {language === 'bm' ? 'Purata Markah' : 'Average Score'}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Strongest Topics */}
        <motion.div variants={reducedMotion ? {} : itemVariants} className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-sm">
          <h2 className="text-xl font-black text-slate-800 dark:text-white mb-6 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-emerald-500" />
            {language === 'bm' ? 'Topik Paling Kukuh' : 'Strongest Topics'}
          </h2>
          <div className="space-y-4">
            {stats.strongestTopics.map((topic, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 rounded-full flex items-center justify-center font-bold">
                    {i + 1}
                  </div>
                  <div>
                    <div className="font-bold text-slate-800 dark:text-white">{topic.name}</div>
                    <div className="text-xs text-slate-500">{topic.attempts} yr cubaan</div>
                  </div>
                </div>
                <div className="text-emerald-600 font-black">{(topic.accuracy * 100).toFixed(0)}%</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Weakest Topics (AI Insight) */}
        <motion.div variants={reducedMotion ? {} : itemVariants} className="bg-gradient-to-br from-amber-50 to-rose-50 dark:from-amber-900/10 dark:to-rose-900/10 rounded-3xl p-8 border border-amber-100 dark:border-amber-900/50 shadow-sm">
          <h2 className="text-xl font-black text-amber-900 dark:text-amber-100 mb-6 flex items-center gap-2">
            <AlertCircle className="w-6 h-6 text-amber-500" />
            {language === 'bm' ? 'Tumpuan Diperlukan (Intervensi AI)' : 'Focus Needed (AI Intervention)'}
          </h2>
          <div className="space-y-4">
            {stats.weakestTopics.map((topic, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-amber-100 dark:bg-amber-900/50 text-amber-600 rounded-full flex items-center justify-center font-bold">
                    !
                  </div>
                  <div>
                    <div className="font-bold text-slate-800 dark:text-white">{topic.name}</div>
                    <div className="text-xs text-slate-500">{topic.attempts} yr cubaan</div>
                  </div>
                </div>
                <div className="text-amber-600 font-black">{(topic.accuracy * 100).toFixed(0)}%</div>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-amber-100 dark:bg-amber-900/30 rounded-2xl text-amber-800 dark:text-amber-200 text-sm font-medium flex gap-3">
            <BookOpen className="w-5 h-5 shrink-0" />
            <p>
              {language === 'bm' 
                ? 'Sistem mencadangkan latihan pengukuhan untuk topik-topik di atas. 3 orang murid berada pada tahap kritikal.' 
                : 'The system recommends reinforcement exercises for the topics above. 3 students are at critical levels.'}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Active Students Overview */}
      <motion.div variants={reducedMotion ? {} : itemVariants} className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-black text-slate-800 dark:text-white">
            {language === 'bm' ? 'Murid Teratas Minggu Ini' : 'Top Students This Week'}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700 text-sm text-slate-500 uppercase tracking-wider">
                <th className="p-4 font-bold">Murid</th>
                <th className="p-4 font-bold">Kelas</th>
                <th className="p-4 font-bold">Level</th>
                <th className="p-4 font-bold">XP</th>
                <th className="p-4 font-bold">Aktiviti Selesai</th>
              </tr>
            </thead>
            <tbody>
              {[...students].sort((a,b) => b.progress.xp - a.progress.xp).slice(0, 3).map((student) => (
                <tr key={student.id} className="border-b border-slate-50 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="p-4 flex items-center gap-3">
                    <span className="text-2xl">{student.avatar}</span>
                    <span className="font-bold text-slate-800 dark:text-white">{student.name}</span>
                  </td>
                  <td className="p-4 text-slate-600 dark:text-slate-300 font-medium">{student.className}</td>
                  <td className="p-4">
                    <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-bold">
                      Lvl {student.progress.level}
                    </span>
                  </td>
                  <td className="p-4 font-black text-slate-700 dark:text-slate-300">{student.progress.xp}</td>
                  <td className="p-4 text-slate-600 dark:text-slate-300 font-medium">{student.progress.completedActivities.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
}
