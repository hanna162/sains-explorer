import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useStore } from '../store/useStore';
import { FileText, Download, CheckCircle2, AlertCircle } from 'lucide-react';
import { generatePBDRecommendation } from '../data/mockStudents';
import { useTeacherStore } from '../store/useTeacherStore';

export default function Reports() {
  const { language, reducedMotion } = useStore();
  const { students } = useTeacherStore();
  const [reportType, setReportType] = useState('pbd');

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

  const handlePrint = () => {
    window.print();
  };

  const handleExportCSV = () => {
    const headers = ['Nama Murid', 'Kelas', 'Cadangan PBD', 'Markah Purata', 'Status'];
    const rows = students.map(s => {
      let totalCorrect = 0, totalAttempts = 0;
      Object.values(s.progress.topicStats || {}).forEach(stat => {
        totalCorrect += stat.correct;
        totalAttempts += stat.totalAttempts;
      });
      const avg = totalAttempts > 0 ? ((totalCorrect/totalAttempts)*100).toFixed(1) : 0;
      const status = totalAttempts > 0 ? 'Aktif' : 'Pasif';
      return [s.name, s.className, generatePBDRecommendation(s.progress), `${avg}%`, status];
    });

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows.map(e => e.join(','))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `laporan_${reportType}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.div 
      variants={reducedMotion ? {} : containerVariants}
      initial="hidden"
      animate="show"
      className="max-w-5xl mx-auto space-y-8 pb-12"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <h1 className="text-3xl font-black text-slate-800 dark:text-white flex items-center gap-3">
          <FileText className="w-8 h-8 text-indigo-500" />
          {language === 'bm' ? 'Laporan & PBD' : 'Reports & PBD'}
        </h1>
        <div className="flex gap-2">
          <button onClick={handlePrint} className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold transition-colors">
            Cetak PDF
          </button>
          <button onClick={handleExportCSV} className="px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 font-bold flex items-center gap-2 transition-colors">
            <Download className="w-4 h-4" /> CSV / Excel
          </button>
        </div>
      </div>

      <div className="flex bg-white dark:bg-slate-800 p-2 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm w-fit mb-8">
        <button 
          onClick={() => setReportType('pbd')}
          className={`px-6 py-2 rounded-xl font-bold text-sm transition-all ${reportType === 'pbd' ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300' : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'}`}
        >
          {language === 'bm' ? 'Cadangan Tahap Penguasaan (PBD)' : 'Mastery Level Suggestions'}
        </button>
        <button 
          onClick={() => setReportType('ai')}
          className={`px-6 py-2 rounded-xl font-bold text-sm transition-all ${reportType === 'ai' ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300' : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'}`}
        >
          {language === 'bm' ? 'Intervensi AI Tutor' : 'AI Tutor Interventions'}
        </button>
      </div>

      <motion.div variants={reducedMotion ? {} : itemVariants} className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden print-section">
        {reportType === 'pbd' ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-500 uppercase tracking-wider">
                  <th className="p-4 font-bold">Nama Murid</th>
                  <th className="p-4 font-bold">Kelas</th>
                  <th className="p-4 font-bold text-center">Ketepatan</th>
                  <th className="p-4 font-bold text-center">Tahap Dicadangkan</th>
                  <th className="p-4 font-bold">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {students.map(s => {
                  let totalCorrect = 0, totalAttempts = 0;
                  Object.values(s.progress.topicStats || {}).forEach(stat => {
                    totalCorrect += stat.correct;
                    totalAttempts += stat.totalAttempts;
                  });
                  const accuracy = totalAttempts > 0 ? (totalCorrect/totalAttempts) : 0;
                  const pbd = generatePBDRecommendation(s.progress);
                  
                  return (
                    <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="p-4 font-bold text-slate-800 dark:text-white flex items-center gap-3">
                        {s.avatar} {s.name}
                      </td>
                      <td className="p-4 text-slate-600 dark:text-slate-400">{s.className}</td>
                      <td className="p-4 text-center font-bold text-slate-700 dark:text-slate-300">
                        {totalAttempts > 0 ? `${(accuracy * 100).toFixed(0)}%` : 'N/A'}
                      </td>
                      <td className="p-4 text-center">
                        <span className={`inline-block px-3 py-1 rounded-lg font-black text-sm ${
                          pbd === 'TP6' || pbd === 'TP5' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                          pbd === 'TP4' || pbd === 'TP3' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                          'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400'
                        }`}>
                          {pbd}
                        </span>
                      </td>
                      <td className="p-4">
                        <button className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline text-sm">
                          {language === 'bm' ? 'Sahkan' : 'Verify'}
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-6 space-y-6">
            <div className="p-6 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50 rounded-2xl">
              <h3 className="font-black text-amber-900 dark:text-amber-100 mb-4 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-amber-500" />
                Murid Memerlukan Bantuan (Bimbingan)
              </h3>
              <div className="space-y-3">
                {students.filter(s => generatePBDRecommendation(s.progress) === 'TP1' || generatePBDRecommendation(s.progress) === 'TP2').map(s => (
                  <div key={s.id} className="flex justify-between items-center bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-amber-100 dark:border-amber-800">
                    <div className="font-bold">{s.name} ({s.className})</div>
                    <button className="px-4 py-2 bg-amber-100 text-amber-700 rounded-lg text-sm font-bold">Jana Latihan AI</button>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="p-6 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/50 rounded-2xl">
              <h3 className="font-black text-emerald-900 dark:text-emerald-100 mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                Murid Pengayaan (Projek STEM)
              </h3>
              <div className="space-y-3">
                {students.filter(s => generatePBDRecommendation(s.progress) === 'TP5' || generatePBDRecommendation(s.progress) === 'TP6').map(s => (
                  <div key={s.id} className="flex justify-between items-center bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-emerald-100 dark:border-emerald-800">
                    <div className="font-bold">{s.name} ({s.className})</div>
                    <button className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-lg text-sm font-bold">Beri Projek KBAT</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
