import React, { useMemo } from 'react';
import { useStore } from '../store/useStore';
import { 
  Award, Zap, Clock, CalendarDays, BarChart3, TrendingUp, TrendingDown, Download, FileText, Target, Lightbulb, BookOpenCheck, FlaskConical, CircleAlert
} from 'lucide-react';

export default function ParentDashboard() {
  const { language, progress, reducedMotion } = useStore();

  const mockChildInfo = {
    name: 'Ahmad Faiz',
    year: 4,
    class: '4 Bestari',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad'
  };

  // Derive stats from progress
  const topicStats = progress.topicStats || {};
  const topics = Object.keys(topicStats);
  
  let strongestTopic = 'Tiada Data';
  let weakestTopic = 'Tiada Data';
  let avgScore = 0;
  
  if (topics.length > 0) {
    const sortedTopics = topics.sort((a, b) => {
      const pA = topicStats[a].totalAttempts ? topicStats[a].correct / topicStats[a].totalAttempts : 0;
      const pB = topicStats[b].totalAttempts ? topicStats[b].correct / topicStats[b].totalAttempts : 0;
      return pB - pA;
    });
    
    strongestTopic = sortedTopics[0];
    weakestTopic = sortedTopics[sortedTopics.length - 1];
    
    let totalCorrect = 0;
    let totalAttempts = 0;
    topics.forEach(t => {
      totalCorrect += topicStats[t].correct;
      totalAttempts += topicStats[t].totalAttempts;
    });
    avgScore = totalAttempts > 0 ? (totalCorrect / totalAttempts) * 100 : 0;
  }

  const exportReport = (type: 'pdf' | 'csv') => {
    if (type === 'csv') {
      const csv = `Laporan Prestasi Anak\nNama,${mockChildInfo.name}\nTahun,${mockChildInfo.year}\nKelas,${mockChildInfo.class}\nXP,${progress.xp}\nTahap,${progress.level}\nPurata Markah,${avgScore.toFixed(1)}%\nMasa Belajar,${progress.timeSpentMinutes} minit\nTopik Terkuat,${strongestTopic}\nTopik Lemah,${weakestTopic}\n`;
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `laporan_anak_${new Date().getTime()}.csv`;
      a.click();
    } else {
      window.print();
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12 print:m-0 print:w-full print:block">
      
      {/* Header & Export */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-800 dark:text-white">
            {language === 'bm' ? 'Papan Pemuka Ibu Bapa' : 'Parent Dashboard'}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium mt-1">
            {language === 'bm' ? 'Pantau perkembangan dan prestasi pembelajaran anak anda.' : 'Monitor your child\'s learning progress and performance.'}
          </p>
        </div>
        <div className="flex gap-2 print:hidden">
          <button onClick={() => exportReport('csv')} className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-bold transition-colors">
            <Download className="w-4 h-4" /> CSV
          </button>
          <button onClick={() => exportReport('pdf')} className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-colors">
            <FileText className="w-4 h-4" /> PDF
          </button>
        </div>
      </div>

      {/* Profil Anak */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row gap-8 items-center">
        <div className="w-24 h-24 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden shrink-0 border-4 border-indigo-100 dark:border-indigo-900/50">
          <img src={mockChildInfo.avatar} alt="Avatar" className="w-full h-full object-cover" />
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-2xl font-black text-slate-800 dark:text-white">{mockChildInfo.name}</h2>
          <p className="text-slate-500 dark:text-slate-400 font-bold mb-4">Tahun {mockChildInfo.year} &bull; {mockChildInfo.class}</p>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <div className="bg-amber-100 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 px-4 py-2 rounded-xl font-black flex items-center gap-2">
              <Zap className="w-5 h-5 fill-current" /> {progress.xp} XP
            </div>
            <div className="bg-indigo-100 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 px-4 py-2 rounded-xl font-black flex items-center gap-2">
              <Award className="w-5 h-5" /> Tahap {progress.level}
            </div>
            <div className="bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 px-4 py-2 rounded-xl font-black flex items-center gap-2">
              <CalendarDays className="w-5 h-5" /> {progress.dailyStreak} Hari Berturut
            </div>
          </div>
        </div>

        <div className="shrink-0 w-full md:w-auto p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl text-center border border-slate-100 dark:border-slate-800">
          <Clock className="w-6 h-6 text-slate-400 mx-auto mb-2" />
          <div className="text-2xl font-black text-slate-800 dark:text-white">{progress.timeSpentMinutes}</div>
          <div className="text-xs font-bold text-slate-500 uppercase mt-1">Minit Belajar</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-2xl flex items-center justify-center mb-4">
            <TrendingUp className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-1">Topik Paling Kuat</h3>
          <p className="text-lg font-black text-slate-800 dark:text-white line-clamp-2">{strongestTopic}</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="w-12 h-12 bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 rounded-2xl flex items-center justify-center mb-4">
            <TrendingDown className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-1">Perlu Perhatian</h3>
          <p className="text-lg font-black text-slate-800 dark:text-white line-clamp-2">{weakestTopic}</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center mb-4">
            <BarChart3 className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-1">Purata Markah</h3>
          <p className="text-3xl font-black text-slate-800 dark:text-white">{avgScore.toFixed(1)}%</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rounded-2xl flex items-center justify-center mb-4">
            <BookOpenCheck className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-1">Aktiviti Disiapkan</h3>
          <p className="text-3xl font-black text-slate-800 dark:text-white">{progress.completedActivities.length}</p>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Ringkasan Topik */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
          <h3 className="text-xl font-black text-slate-800 dark:text-white mb-6 flex items-center gap-2">
            <Target className="w-6 h-6 text-indigo-500" /> Penguasaan Topik
          </h3>
          
          <div className="space-y-4">
            {topics.length > 0 ? topics.map(t => {
              const stat = topicStats[t];
              const perc = stat.totalAttempts > 0 ? (stat.correct / stat.totalAttempts) * 100 : 0;
              let color = 'bg-rose-500';
              let textColor = 'text-rose-500';
              if (perc >= 80) { color = 'bg-emerald-500'; textColor = 'text-emerald-500'; }
              else if (perc >= 50) { color = 'bg-amber-500'; textColor = 'text-amber-500'; }

              return (
                <div key={t}>
                  <div className="flex justify-between text-sm font-bold mb-1">
                    <span className="text-slate-700 dark:text-slate-300 line-clamp-1 flex-1 pr-4">{t}</span>
                    <span className={textColor}>{perc.toFixed(0)}%</span>
                  </div>
                  <div className="h-2.5 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
                    <div className={`h-full ${color}`} style={{ width: `${perc}%` }} />
                  </div>
                </div>
              );
            }) : (
              <div className="text-center py-8 text-slate-400 font-medium">
                Belum ada rekod pembelajaran. Galakkan anak anda untuk mula belajar!
              </div>
            )}
          </div>
        </div>

        {/* AI Tutor Insights untuk Ibu Bapa */}
        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-8 text-white shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
          
          <div className="relative z-10">
            <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
              <div className="w-10 h-10 bg-white text-indigo-600 rounded-xl flex items-center justify-center font-black">AI</div>
              Cadangan Tutor Pintar
            </h3>

            <div className="space-y-6">
              
              <div className="bg-white/10 p-5 rounded-2xl border border-white/20 backdrop-blur-sm">
                <div className="flex items-center gap-2 font-bold text-indigo-100 mb-2">
                  <Lightbulb className="w-5 h-5 text-yellow-300" /> Fokus Ulang Kaji
                </div>
                <p className="text-sm leading-relaxed">
                  Berdasarkan prestasi terkini, {mockChildInfo.name} agak lemah dalam topik 
                  <span className="font-bold text-white ml-1">"{weakestTopic !== 'Tiada Data' ? weakestTopic : 'Sains Hayat'}"</span>. 
                  Sila jadualkan masa ulang kaji bersama pada hujung minggu ini menggunakan kuiz interaktif.
                </p>
              </div>

              <div className="bg-white/10 p-5 rounded-2xl border border-white/20 backdrop-blur-sm">
                <div className="flex items-center gap-2 font-bold text-indigo-100 mb-2">
                  <FlaskConical className="w-5 h-5 text-emerald-300" /> Aktiviti Praktikal di Rumah
                </div>
                <p className="text-sm leading-relaxed">
                  Ajak anak anda meneroka konsep ketumpatan dengan merendam bahan seperti telur ke dalam air garam. Ini membantu mengukuhkan kefahaman melalui pengalaman praktikal!
                </p>
              </div>

              <div className="bg-white/10 p-5 rounded-2xl border border-white/20 backdrop-blur-sm">
                <div className="flex items-center gap-2 font-bold text-indigo-100 mb-2">
                  <CircleAlert className="w-5 h-5 text-rose-300" /> Peringatan Positif
                </div>
                <p className="text-sm leading-relaxed">
                  Puji usaha gigih {mockChildInfo.name} yang telah mengekalkan streak belajar selama <span className="font-bold text-white">{progress.dailyStreak} hari</span>! Ganjaran kecil boleh meningkatkan motivasi mereka.
                </p>
              </div>

            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
