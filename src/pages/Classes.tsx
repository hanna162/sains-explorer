import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useTeacherStore } from '../store/useTeacherStore';
import { useStore } from '../store/useStore';
import { Plus, Users, Settings, Trash2, Archive, FolderOpen } from 'lucide-react';

export default function Classes() {
  const { classes, students, addClass, deleteClass, archiveClass } = useTeacherStore();
  const { language, reducedMotion } = useStore();
  const [showAddClass, setShowAddClass] = useState(false);
  const [newClassName, setNewClassName] = useState('');
  const [newClassYear, setNewClassYear] = useState(4);

  const handleAddClass = () => {
    if (newClassName.trim()) {
      addClass({ name: newClassName, year: newClassYear });
      setNewClassName('');
      setShowAddClass(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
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
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-black text-slate-800 dark:text-white">
          {language === 'bm' ? 'Pengurusan Kelas' : 'Class Management'}
        </h1>
        <button 
          onClick={() => setShowAddClass(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span className="hidden md:inline">{language === 'bm' ? 'Tambah Kelas' : 'Add Class'}</span>
        </button>
      </div>

      {showAddClass && (
        <motion.div variants={itemVariants} className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-700 mb-8 flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1 w-full">
            <label className="block text-sm font-bold text-slate-500 mb-2">{language === 'bm' ? 'Nama Kelas' : 'Class Name'}</label>
            <input 
              type="text" 
              value={newClassName}
              onChange={(e) => setNewClassName(e.target.value)}
              className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 dark:text-slate-200 font-medium"
              placeholder="e.g. 4 Bestari"
            />
          </div>
          <div className="w-full md:w-32">
            <label className="block text-sm font-bold text-slate-500 mb-2">{language === 'bm' ? 'Tahun' : 'Year'}</label>
            <select 
              value={newClassYear}
              onChange={(e) => setNewClassYear(Number(e.target.value))}
              className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 dark:text-slate-200 font-medium"
            >
              {[1, 2, 3, 4, 5, 6].map(y => (
                <option key={y} value={y}>Tahun {y}</option>
              ))}
            </select>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <button 
              onClick={handleAddClass}
              className="flex-1 md:flex-none px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold transition-colors"
            >
              {language === 'bm' ? 'Simpan' : 'Save'}
            </button>
            <button 
              onClick={() => setShowAddClass(false)}
              className="flex-1 md:flex-none px-6 py-3 bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 rounded-xl font-bold transition-colors"
            >
              {language === 'bm' ? 'Batal' : 'Cancel'}
            </button>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classes.filter(c => !c.isArchived).map(cls => {
          const studentCount = students.filter(s => s.classId === cls.id).length;
          return (
            <motion.div key={cls.id} variants={reducedMotion ? {} : itemVariants} className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col group">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-black text-slate-800 dark:text-white">{cls.name}</h3>
                  <div className="text-sm font-bold text-indigo-500">Tahun {cls.year}</div>
                </div>
                <div className="flex gap-1 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => archiveClass(cls.id)} className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/30 rounded-lg" title="Archive">
                    <Archive className="w-5 h-5" />
                  </button>
                  <button onClick={() => deleteClass(cls.id)} className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-lg" title="Delete">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-4 mb-6 flex-1">
                <div className="flex-1 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-2xl flex flex-col items-center justify-center border border-slate-100 dark:border-slate-800">
                  <Users className="w-6 h-6 text-slate-400 mb-1" />
                  <div className="text-2xl font-black text-slate-700 dark:text-slate-300">{studentCount}</div>
                  <div className="text-xs font-bold text-slate-400 uppercase">Murid</div>
                </div>
              </div>
              <button className="w-full py-3 bg-indigo-50 dark:bg-indigo-900/20 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 font-bold rounded-xl transition-colors">
                {language === 'bm' ? 'Urus Murid' : 'Manage Students'}
              </button>
            </motion.div>
          );
        })}
      </div>

      {classes.some(c => c.isArchived) && (
        <div className="pt-12">
          <h2 className="text-xl font-black text-slate-500 mb-6 flex items-center gap-2">
            <FolderOpen className="w-6 h-6" />
            {language === 'bm' ? 'Kelas Diarkibkan' : 'Archived Classes'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 opacity-70">
            {classes.filter(c => c.isArchived).map(cls => (
              <div key={cls.id} className="bg-slate-50 dark:bg-slate-900/50 rounded-3xl p-6 border border-slate-200 dark:border-slate-800">
                <h3 className="text-lg font-bold text-slate-600 dark:text-slate-400">{cls.name}</h3>
                <div className="text-sm font-medium text-slate-500">Tahun {cls.year}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
