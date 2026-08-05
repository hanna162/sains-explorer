import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useStore } from '../store/useStore';
import { useTeacherStore } from '../store/useTeacherStore';
import { Search, Filter, HelpCircle, Target, TrendingDown, BookOpen } from 'lucide-react';

const mockItems = [
  {
    id: 'q1',
    topic: 'Kemahiran Saintifik',
    type: 'mcq',
    content: 'Apakah langkah pertama dalam penyiasatan saintifik?',
    standard: '1.1 Kemahiran Proses Sains',
    correct: 25,
    wrong: 5,
    total: 30,
    mostChosenWrongOption: 'Membuat hipotesis (3 murid)'
  },
  {
    id: 'q2',
    topic: 'Proses Hidup Manusia',
    type: 'kbat',
    content: 'Mengapakah kadar pernafasan meningkat apabila bersenam?',
    standard: '2.1 Pernafasan Manusia',
    correct: 10,
    wrong: 20,
    total: 30,
    mostChosenWrongOption: 'Badan menjadi panas (12 murid)'
  },
  {
    id: 'q3',
    topic: 'Haiwan',
    type: 'mcq',
    content: 'Antara berikut, yang manakah merupakan ciri khas bagi penguin untuk melindungi diri dari cuaca sejuk?',
    standard: '3.1 Kemandirian Spesies Haiwan',
    correct: 15,
    wrong: 15,
    total: 30,
    mostChosenWrongOption: 'Bulu kalis air (10 murid)'
  }
];

export default function ItemAnalysis() {
  const { language, reducedMotion } = useStore();
  const [searchTerm, setSearchTerm] = useState('');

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
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <h1 className="text-3xl font-black text-slate-800 dark:text-white flex items-center gap-3">
          <BookOpen className="w-8 h-8 text-indigo-500" />
          {language === 'bm' ? 'Analisis Item' : 'Item Analysis'}
        </h1>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder={language === 'bm' ? 'Cari soalan atau standard...' : 'Search question or standard...'}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 dark:text-slate-200"
            />
          </div>
          <button className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {mockItems.filter(i => i.content.toLowerCase().includes(searchTerm.toLowerCase()) || i.standard.toLowerCase().includes(searchTerm.toLowerCase())).map((item, index) => {
          const accuracy = (item.correct / item.total) * 100;
          return (
            <motion.div key={item.id} variants={reducedMotion ? {} : itemVariants} className="bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-8 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row gap-8">
              <div className="flex-1 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 rounded-full flex items-center justify-center font-black shrink-0 mt-1">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white leading-relaxed">{item.content}</h3>
                    <div className="text-sm font-bold text-slate-400 mt-2 flex items-center gap-2">
                      <Target className="w-4 h-4" />
                      {item.standard}
                    </div>
                  </div>
                </div>
                {item.mostChosenWrongOption && (
                  <div className="bg-rose-50 dark:bg-rose-900/10 border border-rose-100 dark:border-rose-900/30 p-4 rounded-xl mt-4 flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold text-rose-900 dark:text-rose-300 mb-1">
                        {language === 'bm' ? 'Jawapan salah paling kerap dipilih:' : 'Most common wrong answer:'}
                      </div>
                      <div className="text-sm font-medium text-rose-700 dark:text-rose-400">"{item.mostChosenWrongOption}"</div>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="w-full md:w-64 flex flex-col justify-center shrink-0">
                <div className="mb-2 flex justify-between items-end">
                  <div className="text-sm font-bold text-slate-500 uppercase">{language === 'bm' ? 'Peratus Betul' : 'Correct %'}</div>
                  <div className={`text-3xl font-black ${accuracy >= 80 ? 'text-emerald-500' : accuracy >= 50 ? 'text-amber-500' : 'text-rose-500'}`}>
                    {accuracy.toFixed(0)}%
                  </div>
                </div>
                <div className="h-4 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden mb-4">
                  <div 
                    className={`h-full rounded-full ${accuracy >= 80 ? 'bg-emerald-500' : accuracy >= 50 ? 'bg-amber-500' : 'bg-rose-500'}`} 
                    style={{ width: `${accuracy}%` }} 
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center bg-slate-50 dark:bg-slate-900/50 p-2 rounded-xl border border-slate-100 dark:border-slate-800">
                    <div className="font-black text-emerald-600">{item.correct}</div>
                    <div className="text-xs font-bold text-slate-400">{language === 'bm' ? 'Betul' : 'Correct'}</div>
                  </div>
                  <div className="text-center bg-slate-50 dark:bg-slate-900/50 p-2 rounded-xl border border-slate-100 dark:border-slate-800">
                    <div className="font-black text-rose-600">{item.wrong}</div>
                    <div className="text-xs font-bold text-slate-400">{language === 'bm' ? 'Salah' : 'Wrong'}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
