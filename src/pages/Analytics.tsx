import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { useStore } from '../store/useStore';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { getClassStats } from '../data/mockStudents';
import { useTeacherStore } from '../store/useTeacherStore';

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#14b8a6', '#f59e0b', '#ef4444'];

export default function Analytics() {
  const { language, reducedMotion } = useStore();
  const { students } = useTeacherStore();
  const stats = useMemo(() => getClassStats(students), [students]);

  // Prepare data for charts
  const topicData = stats.mostActiveTopics.map(t => ({
    name: t.name,
    attempts: t.attempts,
    score: Math.round(t.accuracy * 100)
  }));

  const activityData = [
    { name: 'Mon', completed: 12 },
    { name: 'Tue', completed: 19 },
    { name: 'Wed', completed: 15 },
    { name: 'Thu', completed: 22 },
    { name: 'Fri', completed: 30 },
    { name: 'Sat', completed: 8 },
    { name: 'Sun', completed: 14 },
  ];

  const difficultyData = [
    { name: 'Rendah (TP1-TP2)', value: 15 },
    { name: 'Sederhana (TP3-TP4)', value: 45 },
    { name: 'Tinggi (TP5-TP6)', value: 20 },
  ];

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
      <h1 className="text-3xl font-black text-slate-800 dark:text-white mb-8">
        {language === 'bm' ? 'Analitik Kelas' : 'Class Analytics'}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Trend Aktiviti Mingguan */}
        <motion.div variants={reducedMotion ? {} : itemVariants} className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-sm">
          <h2 className="text-xl font-black text-slate-800 dark:text-white mb-6">
            {language === 'bm' ? 'Trend Aktiviti Mingguan' : 'Weekly Activity Trend'}
          </h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={activityData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  cursor={{ stroke: '#e2e8f0', strokeWidth: 2 }}
                />
                <Line type="monotone" dataKey="completed" stroke="#6366f1" strokeWidth={4} dot={{ r: 6, fill: '#6366f1', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Prestasi Topik */}
        <motion.div variants={reducedMotion ? {} : itemVariants} className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-sm">
          <h2 className="text-xl font-black text-slate-800 dark:text-white mb-6">
            {language === 'bm' ? 'Prestasi Topik Utama' : 'Main Topic Performance'}
          </h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topicData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" horizontal={false} />
                <XAxis type="number" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} width={100} />
                <Tooltip 
                  contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  cursor={{ fill: '#f1f5f9' }}
                />
                <Bar dataKey="score" fill="#8b5cf6" radius={[0, 4, 4, 0]} barSize={24} name="Markah (%)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Taburan Kemahiran */}
        <motion.div variants={reducedMotion ? {} : itemVariants} className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-sm">
          <h2 className="text-xl font-black text-slate-800 dark:text-white mb-6">
            {language === 'bm' ? 'Taburan Penguasaan (PBD)' : 'Mastery Distribution (PBD)'}
          </h2>
          <div className="h-72 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={difficultyData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {difficultyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Analisis Item AI */}
        <motion.div variants={reducedMotion ? {} : itemVariants} className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col">
          <h2 className="text-xl font-black text-slate-800 dark:text-white mb-6">
            {language === 'bm' ? 'Analisis Item oleh AI' : 'AI Item Analysis'}
          </h2>
          <div className="flex-1 space-y-4">
            <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/50 rounded-2xl">
              <div className="font-bold text-indigo-900 dark:text-indigo-200 mb-2">Soalan Paling Sukar</div>
              <p className="text-sm text-indigo-700 dark:text-indigo-300">
                Topik "Proses Hidup Manusia" (Tahap: KBAT). Kadar kesalahan: 65%. 
                Cadangan AI: Sediakan simulasi 3D bagi pernafasan.
              </p>
            </div>
            <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/50 rounded-2xl">
              <div className="font-bold text-emerald-900 dark:text-emerald-200 mb-2">Pencapaian Terbaik</div>
              <p className="text-sm text-emerald-700 dark:text-emerald-300">
                Topik "Haiwan" (Tahap: Objektif). Kadar ketepatan: 88%. 
                Cadangan AI: Maju ke aras yang lebih tinggi (KBAT).
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
