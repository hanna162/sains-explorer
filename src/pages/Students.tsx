import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useStore } from '../store/useStore';
import { Search, Filter, Download } from 'lucide-react';
import { generatePBDRecommendation } from '../data/mockStudents';
import { useTeacherStore } from '../store/useTeacherStore';

export default function Students() {
  const { language, reducedMotion } = useStore();
  const { students } = useTeacherStore();
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.className.toLowerCase().includes(searchTerm.toLowerCase())
  );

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

  const handleExport = () => {
    // Basic CSV export simulation
    const headers = ['Name', 'Class', 'Level', 'XP', 'Activities', 'Suggested PBD'];
    const rows = filteredStudents.map(s => [
      s.name, 
      s.className, 
      s.progress.level, 
      s.progress.xp, 
      s.progress.completedActivities.length,
      generatePBDRecommendation(s.progress)
    ]);
    const csvContent = "data:text/csv;charset=utf-8," 
        + [headers.join(','), ...rows.map(e => e.join(','))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "student_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.div 
      variants={reducedMotion ? {} : containerVariants}
      initial="hidden"
      animate="show"
      className="max-w-6xl mx-auto space-y-8 pb-12"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <h1 className="text-3xl font-black text-slate-800 dark:text-white">
          {language === 'bm' ? 'Profil Murid' : 'Student Profiles'}
        </h1>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder={language === 'bm' ? 'Cari nama, kelas...' : 'Search name, class...'}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 dark:text-slate-200"
            />
          </div>
          <button className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300">
            <Filter className="w-5 h-5" />
          </button>
          <button onClick={handleExport} className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 flex items-center gap-2 font-bold px-4">
            <Download className="w-5 h-5" />
            <span className="hidden md:inline">{language === 'bm' ? 'Eksport' : 'Export'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStudents.map(student => {
          const pbd = generatePBDRecommendation(student.progress);
          return (
            <motion.div key={student.id} variants={reducedMotion ? {} : itemVariants} className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-slate-100 dark:bg-slate-900 rounded-2xl flex items-center justify-center text-3xl">
                  {student.avatar}
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-800 dark:text-white leading-tight">{student.name}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{student.className}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-6 flex-1">
                <div className="bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                  <div className="text-xs text-slate-500 uppercase font-bold mb-1">XP</div>
                  <div className="font-black text-indigo-600 dark:text-indigo-400">{student.progress.xp}</div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                  <div className="text-xs text-slate-500 uppercase font-bold mb-1">Level</div>
                  <div className="font-black text-amber-600 dark:text-amber-400">{student.progress.level}</div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                  <div className="text-xs text-slate-500 uppercase font-bold mb-1">Aktiviti</div>
                  <div className="font-black text-emerald-600 dark:text-emerald-400">{student.progress.completedActivities.length}</div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                  <div className="text-xs text-slate-500 uppercase font-bold mb-1">Masa</div>
                  <div className="font-black text-purple-600 dark:text-purple-400">{student.progress.timeSpentMinutes}m</div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
                <div className="text-sm font-bold text-slate-500">CADANGAN PBD:</div>
                <div className={`px-3 py-1 rounded-lg font-black text-sm ${
                  pbd === 'TP6' || pbd === 'TP5' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                  pbd === 'TP4' || pbd === 'TP3' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                  'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400'
                }`}>
                  {pbd}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
