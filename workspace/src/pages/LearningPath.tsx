import React, { useState, useEffect } from 'react';
import { useStore } from '../store/useStore';
import { fetchYearData } from '../data/db';
import { LearningObject } from '../types';
import { BookOpen, ChevronRight, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function LearningPath() {
  const { language } = useStore();
  const [selectedYear, setSelectedYear] = useState<number>(1);
  const [topics, setTopics] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchYearData(selectedYear).then(data => {
      // Extract unique topics for the selected year
      const uniqueTopics = Array.from(new Set(data.map(item => item.topic)));
      setTopics(uniqueTopics);
      setLoading(false);
    });
  }, [selectedYear]);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-800 dark:text-white mb-2">
          {language === 'bm' ? 'Laluan Pembelajaran' : 'Learning Path'}
        </h1>
        <p className="text-slate-500 dark:text-slate-400">
          {language === 'bm' ? 'Pilih tahun dan topik untuk mula belajar.' : 'Select a year and topic to start learning.'}
        </p>
      </div>

      <div className="flex gap-6 flex-col md:flex-row">
        {/* Year Selector */}
        <div className="w-full md:w-64 shrink-0 flex md:flex-col gap-2 overflow-x-auto pb-4 md:pb-0">
          {[1, 2, 3, 4, 5, 6].map(year => (
            <button
              key={year}
              onClick={() => setSelectedYear(year)}
              className={`px-4 py-3 rounded-xl font-bold text-left whitespace-nowrap transition-all flex items-center justify-between ${
                selectedYear === year
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
              }`}
            >
              <span>{language === 'bm' ? `Tahun ${year}` : `Year ${year}`}</span>
              {selectedYear === year && <ChevronRight className="w-5 h-5 opacity-70" />}
            </button>
          ))}
        </div>

        {/* Topics List */}
        <div className="flex-1 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 p-6 md:p-8 min-h-[500px]">
          {loading ? (
            <div className="flex justify-center items-center h-full">
              <div className="w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {topics.map((topic, idx) => (
                <Link
                  key={idx}
                  to={`/quiz/${selectedYear}/${encodeURIComponent(topic)}`}
                  className="group block p-5 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-500 hover:shadow-md transition-all relative overflow-hidden bg-slate-50 dark:bg-slate-900/50 hover:bg-white dark:hover:bg-slate-800"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/50 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
                      <BookOpen className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-1">{topic}</h3>
                  <div className="flex items-center text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                    <span>Topik {idx + 1}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
