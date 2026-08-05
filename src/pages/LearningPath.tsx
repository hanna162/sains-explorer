import React, { useState, useEffect } from 'react';
import { useStore } from '../store/useStore';
import { fetchYearData } from '../data/db';
import { BookOpen, ChevronRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { playSound } from '../utils/audio';

export default function LearningPath() {
  const { language, soundEnabled, reducedMotion } = useStore();
  const [selectedYear, setSelectedYear] = useState<number>(1);
  const [topics, setTopics] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchYearData(selectedYear).then(data => {
      const uniqueTopics = Array.from(new Set(data.map(item => item.topic)));
      setTopics(uniqueTopics);
      setLoading(false);
    });
  }, [selectedYear]);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="max-w-6xl mx-auto pb-12">
      <div className="mb-10">
        <h1 className="text-4xl font-black text-slate-800 dark:text-white mb-3 tracking-tight">
          {language === 'bm' ? 'Laluan Pembelajaran' : 'Learning Path'}
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">
          {language === 'bm' ? 'Pilih tahun dan topik untuk mula belajar.' : 'Select a year and topic to start learning.'}
        </p>
      </div>

      <div className="flex gap-8 flex-col md:flex-row">
        {/* Year Selector */}
        <div className="w-full md:w-72 shrink-0 flex md:flex-col gap-3 overflow-x-auto pb-4 md:pb-0 scrollbar-hide">
          {[1, 2, 3, 4, 5, 6].map(year => (
            <motion.button
              key={year}
              whileHover={!reducedMotion ? { scale: 1.02, x: 4 } : {}}
              whileTap={!reducedMotion ? { scale: 0.98 } : {}}
              onClick={() => { playSound('click', soundEnabled); setSelectedYear(year); }}
              className={`px-6 py-4 rounded-2xl font-black text-left whitespace-nowrap transition-colors flex items-center justify-between border-2 ${
                selectedYear === year
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-200 dark:shadow-none'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 border-slate-200 dark:border-slate-700'
              }`}
            >
              <span className="text-lg">{language === 'bm' ? `Tahun ${year}` : `Year ${year}`}</span>
              {selectedYear === year && (
                <motion.div initial={{ x: -10, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
                  <ChevronRight className="w-6 h-6 opacity-80" />
                </motion.div>
              )}
            </motion.button>
          ))}
        </div>

        {/* Topics List */}
        <div className="flex-1 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 p-6 md:p-10 min-h-[500px] shadow-sm">
          {loading ? (
            <div className="flex justify-center items-center h-full">
              <motion.div 
                animate={reducedMotion ? {} : { rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full"
              />
            </div>
          ) : (
            <motion.div 
              variants={reducedMotion ? {} : container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {topics.map((topic, idx) => (
                <motion.div key={idx} variants={reducedMotion ? {} : item}>
                  <Link
                    to={`/notes/${selectedYear}/${encodeURIComponent(topic)}`}
                    onClick={() => playSound('click', soundEnabled)}
                    className="group block p-6 rounded-3xl border-2 border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-500 hover:shadow-xl hover:shadow-indigo-100 dark:hover:shadow-none transition-all relative overflow-hidden bg-slate-50 dark:bg-slate-900/50 hover:bg-white dark:hover:bg-slate-800"
                  >
                    <div className="absolute -right-6 -top-6 w-24 h-24 bg-indigo-50 dark:bg-indigo-900/20 rounded-full group-hover:scale-150 transition-transform duration-500 ease-out" />
                    
                    <div className="flex justify-between items-start mb-6 relative z-10">
                      <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/50 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 shadow-sm">
                        <BookOpen className="w-6 h-6" />
                      </div>
                      <div className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 group-hover:border-indigo-200 dark:group-hover:border-indigo-800 transition-colors">
                        <Play className="w-4 h-4 ml-0.5" />
                      </div>
                    </div>
                    
                    <div className="relative z-10">
                      <h3 className="font-black text-xl text-slate-800 dark:text-white mb-2 line-clamp-2 leading-tight">{topic}</h3>
                      <div className="flex items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        <span>Topik {idx + 1}</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
