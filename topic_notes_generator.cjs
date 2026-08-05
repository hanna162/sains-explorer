const fs = require('fs');
const content = `import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useParams, Link } from 'react-router-dom';
import { fetchYearNotes } from '../data/db';
import { useStore } from '../store/useStore';
import { BookOpen, Target, FileText, FlaskConical, Play, Lightbulb, Puzzle, BookMarked, GraduationCap, BrainCircuit, ListChecks, ArrowRight, MessageSquare, AlertTriangle, Home, Star, Share2, Maximize2, Minimize2, CheckCircle2, Clock, BarChart, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import SvgRenderer from '../components/SvgRenderer';

const EmptyFallback = ({ type = 'text' }: { type?: 'card' | 'text' }) => {
  const { language } = useStore();
  const msg = language === 'bm' ? 'Maklumat sedang dikemas kini' : 'Information is being updated';
  if (type === 'card') {
    return (
       <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl text-slate-500 dark:text-slate-400 text-sm italic border border-dashed border-slate-200 dark:border-slate-700 flex items-center justify-center w-full min-h-[100px]">
         {msg}
       </div>
    );
  }
  return <span className="text-slate-400 dark:text-slate-500 italic text-sm">{msg}</span>;
}

const hasData = (data: any) => {
  if (!data) return false;
  if (Array.isArray(data)) return data.length > 0;
  if (typeof data === 'string') return data.trim() !== '';
  return true;
}

const MindMapNode = ({ node }: { node: any }) => {
  return (
    <div className="flex flex-col items-center">
      <motion.div 
        whileHover={{ scale: 1.05 }}
        className="px-5 py-3 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-2xl shadow-lg border border-indigo-400/30 text-sm md:text-base font-bold text-center max-w-[200px] z-10"
      >
        {node.title}
      </motion.div>
      {node.children && node.children.length > 0 && (
        <div className="flex flex-col items-center mt-3">
          <div className="w-0.5 h-6 bg-indigo-300 dark:bg-indigo-700"></div>
          <div className="flex justify-center relative">
            <div className="absolute top-0 h-0.5 bg-indigo-300 dark:bg-indigo-700" style={{ left: '50%', right: '50%', width: \\\`calc(100% - \\\${100 / node.children.length}%)\\\`, transform: 'translateX(-50%)' }}></div>
            {node.children.map((child: any, index: number) => (
              <div key={index} className="flex flex-col items-center px-2 md:px-4 relative">
                <div className="w-0.5 h-6 bg-indigo-300 dark:bg-indigo-700"></div>
                <MindMapNode node={child} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default function TopicNotes() {
  const { year, topic } = useParams();
  const { language } = useStore();
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFullscreenSVG, setIsFullscreenSVG] = useState(false);
  
  const [activeBMFlashcard, setActiveBMFlashcard] = useState(0);
  const [activeENFlashcard, setActiveENFlashcard] = useState(0);

  useEffect(() => {
    if (year) {
      fetchYearNotes(parseInt(year)).then(res => {
        const topicData = res.filter(item => item.topic === decodeURIComponent(topic || ''));
        setData(topicData);
        setLoading(false);
      });
    }
  }, [year, topic]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreenSVG) setIsFullscreenSVG(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreenSVG]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
      </div>
    );
  }

  if (!data.length) {
    return (
      <div className="flex flex-col items-center justify-center py-32 px-4 text-center">
        <BookOpen className="w-16 h-16 text-slate-300 dark:text-slate-600 mb-4" />
        <h2 className="text-2xl font-bold text-slate-700 dark:text-slate-300 mb-2">Nota Belum Tersedia</h2>
        <p className="text-slate-500 dark:text-slate-400">Maaf, nota untuk topik ini sedang dalam pembinaan.</p>
        <Link to="/learn" className="mt-6 px-6 py-2 bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400 font-bold rounded-xl hover:bg-indigo-200 transition-colors">
          Kembali
        </Link>
      </div>
    );
  }

  const note = data[0];
  const decodedTopic = decodeURIComponent(topic || '');

  return (
    <div className="max-w-5xl mx-auto pb-32 space-y-8 px-4 sm:px-6">
      
      {/* 1. Hero Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl mix-blend-overlay"></div>
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-48 h-48 bg-purple-400 opacity-20 rounded-full blur-2xl mix-blend-overlay"></div>
        
        <div className="relative z-10 flex flex-col items-start gap-4">
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white font-bold text-xs rounded-full border border-white/30">
              Tahun {year}
            </span>
            <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white font-bold text-xs rounded-full border border-white/30">
              Unit {hasData(note.unit) ? note.unit : <EmptyFallback />}
            </span>
            <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white font-bold text-xs rounded-full border border-white/30">
              {hasData(note.theme) ? note.theme : <EmptyFallback />}
            </span>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-black text-white leading-tight drop-shadow-sm mt-2">
            {decodedTopic}
          </h1>
          
          <div className="flex flex-wrap gap-3 mt-4">
            <div className="flex items-start gap-2 bg-black/20 backdrop-blur-md p-3 rounded-2xl border border-white/10 max-w-sm">
              <Target className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs text-white/60 font-semibold mb-0.5">Standard Kandungan</div>
                <div className="text-sm font-bold text-white">{hasData(note.standardKandungan) ? note.standardKandungan : <EmptyFallback />}</div>
              </div>
            </div>
            <div className="flex items-start gap-2 bg-black/20 backdrop-blur-md p-3 rounded-2xl border border-white/10 max-w-sm">
              <BookMarked className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs text-white/60 font-semibold mb-0.5">Standard Pembelajaran</div>
                <div className="text-sm font-bold text-white">{hasData(note.standardPembelajaran) ? note.standardPembelajaran : <EmptyFallback />}</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 2. Progress Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        <div className="bg-white dark:bg-slate-800/80 backdrop-blur-xl p-5 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col gap-2">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="w-5 h-5" />
            <span className="font-bold text-xs uppercase tracking-wider">Progress</span>
          </div>
          <div className="text-2xl font-black text-slate-800 dark:text-white">0%</div>
          <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-1.5 mt-1">
            <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '0%' }}></div>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-800/80 backdrop-blur-xl p-5 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col gap-2">
          <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
            <Clock className="w-5 h-5" />
            <span className="font-bold text-xs uppercase tracking-wider">Anggaran Masa</span>
          </div>
          <div className="text-2xl font-black text-slate-800 dark:text-white">45 <span className="text-sm font-bold text-slate-400">minit</span></div>
        </div>
        <div className="bg-white dark:bg-slate-800/80 backdrop-blur-xl p-5 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col gap-2">
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
            <BarChart className="w-5 h-5" />
            <span className="font-bold text-xs uppercase tracking-wider">Kesukaran</span>
          </div>
          <div className="text-2xl font-black text-slate-800 dark:text-white">Sederhana</div>
        </div>
        <div className="bg-white dark:bg-slate-800/80 backdrop-blur-xl p-5 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col gap-2">
          <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400">
            <Layers className="w-5 h-5" />
            <span className="font-bold text-xs uppercase tracking-wider">Aktiviti</span>
          </div>
          <div className="text-2xl font-black text-slate-800 dark:text-white">4 <span className="text-sm font-bold text-slate-400">modul</span></div>
        </div>
      </motion.div>

      {/* 5. Gambar Rajah (Interactive SVG) */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl border border-slate-200 dark:border-slate-700 shadow-lg overflow-hidden relative group"
      >
        <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
          <h3 className="font-black text-slate-800 dark:text-white flex items-center gap-2">
            <span className="text-xl">🔍</span> Gambar Rajah Interaktif
          </h3>
          {hasData(note.svg) && (
            <button 
              onClick={() => setIsFullscreenSVG(true)}
              className="p-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
            >
              <Maximize2 className="w-5 h-5" />
            </button>
          )}
        </div>
        <div className="p-6 md:p-10 flex justify-center items-center min-h-[300px] bg-slate-50/50 dark:bg-slate-900/50 overflow-hidden relative">
          {hasData(note.svg) ? (
            <div className="transform transition-transform duration-500 hover:scale-105">
              <SvgRenderer svgId={note.svg} />
            </div>
          ) : <EmptyFallback type="card" />}
        </div>
      </motion.div>

      {/* SVG Fullscreen Modal */}
      <AnimatePresence>
        {isFullscreenSVG && hasData(note.svg) && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
          >
            <button 
              onClick={() => setIsFullscreenSVG(false)}
              className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 text-white rounded-2xl transition-colors backdrop-blur-md"
            >
              <Minimize2 className="w-6 h-6" />
            </button>
            <div className="w-full max-w-5xl h-[80vh] flex items-center justify-center p-8 bg-white dark:bg-slate-900 rounded-3xl overflow-auto shadow-2xl relative">
              <SvgRenderer svgId={note.svg} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 3. Nota BM */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-slate-800/90 backdrop-blur-xl rounded-3xl border border-indigo-100 dark:border-indigo-900/30 shadow-lg overflow-hidden flex flex-col h-full"
        >
          <div className="bg-indigo-50 dark:bg-indigo-900/20 px-6 py-4 border-b border-indigo-100 dark:border-indigo-900/30">
            <div className="font-black text-indigo-900 dark:text-indigo-300 flex items-center gap-2">
              <span className="text-2xl">🇲🇾</span> Nota Utama (Bahasa Melayu)
            </div>
          </div>
          <div className="p-6 md:p-8 flex-grow">
            {hasData(note.notaBM) ? (
              <div className="prose prose-slate dark:prose-invert prose-indigo max-w-none prose-headings:font-black prose-h2:text-2xl prose-h3:text-xl prose-a:text-indigo-600 prose-p:text-justify prose-p:leading-relaxed prose-li:marker:text-indigo-500">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{note.notaBM as string}</ReactMarkdown>
              </div>
            ) : <EmptyFallback type="card" />}
          </div>
        </motion.div>
        
        {/* 4. Note English (DLP) */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-slate-50 dark:bg-slate-800/60 backdrop-blur-xl rounded-3xl border border-slate-200 dark:border-slate-700 shadow-md overflow-hidden flex flex-col h-full"
        >
          <div className="bg-slate-100 dark:bg-slate-800 px-6 py-4 border-b border-slate-200 dark:border-slate-700">
            <div className="font-black text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <span className="text-2xl">🇬🇧</span> English Notes (DLP)
            </div>
          </div>
          <div className="p-6 md:p-8 flex-grow">
            {hasData(note.noteEN) ? (
              <div className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-black prose-h2:text-2xl prose-h3:text-xl prose-a:text-slate-600 prose-p:text-justify prose-p:leading-relaxed prose-li:marker:text-slate-500">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{note.noteEN as string}</ReactMarkdown>
              </div>
            ) : <EmptyFallback type="card" />}
          </div>
        </motion.div>
      </div>

      {/* 10. Ringkasan Bab */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl p-1 shadow-lg"
      >
        <div className="bg-white dark:bg-slate-900 rounded-[22px] p-6 md:p-8 h-full">
          <h3 className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 mb-4 flex items-center gap-2">
            <ListChecks className="w-6 h-6 text-blue-500" />
            {language === 'bm' ? 'Ringkasan Topik' : 'Topic Summary'}
          </h3>
          {hasData(note.ringkasan) ? (
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-medium text-lg">
              {note.ringkasan}
            </p>
          ) : <EmptyFallback type="card" />}
        </div>
      </motion.div>

      {/* 6. Kotak Premium (Grid of premium cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-amber-50 dark:bg-amber-900/10 p-6 rounded-3xl border border-amber-200 dark:border-amber-900/30 shadow-sm flex flex-col">
          <h3 className="text-lg font-black text-amber-800 dark:text-amber-400 mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 shrink-0" /> 📌 Fakta Penting
          </h3>
          <div className="flex-grow flex flex-col justify-center">
            {hasData(note.faktaPenting) ? (
              <ul className="space-y-3">
                {note.faktaPenting?.map((fakta: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-amber-900 dark:text-amber-300 bg-white/50 dark:bg-slate-800/50 p-3 rounded-xl">
                    <ArrowRight className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <span className="font-medium">{fakta}</span>
                  </li>
                ))}
              </ul>
            ) : <EmptyFallback type="card" />}
          </div>
        </div>

        <div className="bg-emerald-50 dark:bg-emerald-900/10 p-6 rounded-3xl border border-emerald-200 dark:border-emerald-900/30 shadow-sm flex flex-col">
          <h3 className="text-lg font-black text-emerald-800 dark:text-emerald-400 mb-4 flex items-center gap-2">
            <Lightbulb className="w-5 h-5 shrink-0" /> 💡 Tips Mengingat
          </h3>
          <div className="flex-grow flex flex-col justify-center">
            {hasData(note.tipsMengingat) ? (
              <div className="bg-white/50 dark:bg-slate-800/50 p-4 rounded-xl text-emerald-900 dark:text-emerald-300 text-sm font-bold leading-relaxed h-full">
                {note.tipsMengingat}
              </div>
            ) : <EmptyFallback type="card" />}
          </div>
        </div>

        <div className="bg-rose-50 dark:bg-rose-900/10 p-6 rounded-3xl border border-rose-200 dark:border-rose-900/30 shadow-sm flex flex-col">
          <h3 className="text-lg font-black text-rose-800 dark:text-rose-400 mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 shrink-0" /> ⚠ Kesalahan Lazim
          </h3>
          <div className="flex-grow flex flex-col justify-center">
            {hasData(note.kesalahanLazim) ? (
              <div className="bg-white/50 dark:bg-slate-800/50 p-4 rounded-xl text-rose-900 dark:text-rose-300 text-sm font-bold leading-relaxed h-full">
                {note.kesalahanLazim}
              </div>
            ) : <EmptyFallback type="card" />}
          </div>
        </div>

        <div className="bg-teal-50 dark:bg-teal-900/10 p-6 rounded-3xl border border-teal-200 dark:border-teal-900/30 shadow-sm lg:col-span-2 xl:col-span-1 flex flex-col">
          <h3 className="text-lg font-black text-teal-800 dark:text-teal-400 mb-4 flex items-center gap-2">
            <Home className="w-5 h-5 shrink-0" /> 🏡 Kehidupan Harian
          </h3>
          <div className="flex-grow flex flex-col justify-center space-y-3">
            {hasData(note.contohKehidupan) ? (
              <div className="bg-white/50 dark:bg-slate-800/50 p-4 rounded-xl text-teal-900 dark:text-teal-300 text-sm font-medium leading-relaxed">
                {note.contohKehidupan}
              </div>
            ) : <EmptyFallback type="card" />}
            {hasData(note.aplikasiDunia) && (
              <div className="bg-white/50 dark:bg-slate-800/50 p-4 rounded-xl text-teal-900 dark:text-teal-300 text-sm font-medium leading-relaxed">
                <strong>Aplikasi Dunia Sebenar:</strong><br/>{note.aplikasiDunia}
              </div>
            )}
          </div>
        </div>

        <div className="bg-cyan-50 dark:bg-cyan-900/10 p-6 rounded-3xl border border-cyan-200 dark:border-cyan-900/30 shadow-sm lg:col-span-2 xl:col-span-1 flex flex-col">
          <h3 className="text-lg font-black text-cyan-800 dark:text-cyan-400 mb-4 flex items-center gap-2">
            <FlaskConical className="w-5 h-5 shrink-0" /> 🔬 STEM Corner
          </h3>
          <div className="flex-grow flex flex-col justify-center space-y-3">
            {hasData(note.stemCorner) ? (
              <div className="bg-white/50 dark:bg-slate-800/50 p-4 rounded-xl text-cyan-900 dark:text-cyan-300 text-sm font-medium leading-relaxed">
                {note.stemCorner}
              </div>
            ) : <EmptyFallback type="card" />}
            {hasData(note.aktivitiRumah) && (
              <div className="bg-white/50 dark:bg-slate-800/50 p-4 rounded-xl text-cyan-900 dark:text-cyan-300 text-sm font-medium leading-relaxed">
                <strong>Aktiviti Rumah:</strong><br/>{note.aktivitiRumah}
              </div>
            )}
          </div>
        </div>

        <div className="bg-orange-50 dark:bg-orange-900/10 p-6 rounded-3xl border border-orange-200 dark:border-orange-900/30 shadow-sm lg:col-span-2 xl:col-span-1 flex flex-col">
          <h3 className="text-lg font-black text-orange-800 dark:text-orange-400 mb-4 flex items-center gap-2">
            <BrainCircuit className="w-5 h-5 shrink-0" /> 🧠 KBAT Corner
          </h3>
          <div className="flex-grow flex flex-col justify-center">
            {hasData(note.kbat) ? (
              <div className="bg-white/50 dark:bg-slate-800/50 p-4 rounded-xl text-orange-900 dark:text-orange-300 text-sm font-bold italic leading-relaxed h-full">
                "{note.kbat}"
              </div>
            ) : <EmptyFallback type="card" />}
          </div>
        </div>
      </div>

      {/* 9. Peta Minda */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-lg overflow-hidden"
      >
        <div className="p-6 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
          <h3 className="text-xl font-black text-slate-800 dark:text-white flex items-center gap-2">
            <Share2 className="w-6 h-6 text-indigo-500 shrink-0" />
            Peta Minda
          </h3>
        </div>
        <div className="p-8 overflow-x-auto bg-slate-50/50 dark:bg-slate-900/30 min-h-[400px] flex justify-center items-center">
          {hasData(note.petaMinda) ? (
            typeof note.petaMinda === 'string' ? (
              <pre className="font-mono text-sm text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 max-w-full overflow-x-auto">
                {note.petaMinda}
              </pre>
            ) : (
              <div className="py-8 w-full flex justify-center min-w-max">
                <MindMapNode node={note.petaMinda} />
              </div>
            )
          ) : <EmptyFallback type="card" />}
        </div>
      </motion.div>

      {/* 8. Flashcard */}
      <div className="space-y-6">
        <h3 className="text-2xl font-black text-slate-800 dark:text-white flex items-center gap-2 px-2">
          <BookOpen className="w-6 h-6 text-indigo-500 shrink-0" />
          Flashcard (Kad Imbasan)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* BM Flashcards */}
          <div className="bg-indigo-50 dark:bg-indigo-900/10 p-6 rounded-3xl border border-indigo-100 dark:border-indigo-900/30 flex flex-col">
            <h4 className="font-bold text-indigo-800 dark:text-indigo-400 mb-4 text-center">BM</h4>
            <div className="flex-grow flex flex-col justify-center">
              {hasData(note.flashcardBM) ? (
                <>
                  <div className="relative h-48 w-full group [perspective:1000px] cursor-pointer" onClick={() => setActiveBMFlashcard((prev) => (prev + 1) % note.flashcardBM.length)}>
                    <div className="w-full h-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                      {/* Front */}
                      <div className="absolute inset-0 [backface-visibility:hidden] bg-white dark:bg-slate-800 rounded-2xl shadow-md border border-indigo-200 dark:border-indigo-800 p-6 flex flex-col justify-center items-center text-center">
                        <span className="absolute top-4 right-4 text-xs font-bold text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 px-2 py-1 rounded-lg">Tap/Hover</span>
                        <p className="text-lg font-black text-slate-800 dark:text-slate-200">{note.flashcardBM[activeBMFlashcard]?.front}</p>
                      </div>
                      {/* Back */}
                      <div className="absolute inset-0 [backface-visibility:hidden] bg-indigo-600 rounded-2xl shadow-lg p-6 flex flex-col justify-center items-center text-center [transform:rotateY(180deg)]">
                        <p className="text-lg font-black text-white">{note.flashcardBM[activeBMFlashcard]?.back}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-center gap-2 mt-4">
                    {note.flashcardBM.map((_: any, i: number) => (
                      <button key={i} onClick={() => setActiveBMFlashcard(i)} className={\`w-2.5 h-2.5 rounded-full transition-colors \${i === activeBMFlashcard ? 'bg-indigo-600' : 'bg-indigo-200 dark:bg-indigo-800'}\`} />
                    ))}
                  </div>
                </>
              ) : <EmptyFallback type="card" />}
            </div>
          </div>

          {/* EN Flashcards */}
          <div className="bg-slate-100 dark:bg-slate-800/50 p-6 rounded-3xl border border-slate-200 dark:border-slate-700/50 flex flex-col">
            <h4 className="font-bold text-slate-800 dark:text-slate-400 mb-4 text-center">English</h4>
            <div className="flex-grow flex flex-col justify-center">
              {hasData(note.flashcardEN) ? (
                <>
                  <div className="relative h-48 w-full group [perspective:1000px] cursor-pointer" onClick={() => setActiveENFlashcard((prev) => (prev + 1) % note.flashcardEN.length)}>
                    <div className="w-full h-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                      {/* Front */}
                      <div className="absolute inset-0 [backface-visibility:hidden] bg-white dark:bg-slate-800 rounded-2xl shadow-md border border-slate-200 dark:border-slate-700 p-6 flex flex-col justify-center items-center text-center">
                        <span className="absolute top-4 right-4 text-xs font-bold text-slate-400 bg-slate-50 dark:bg-slate-900/30 px-2 py-1 rounded-lg">Tap/Hover</span>
                        <p className="text-lg font-black text-slate-800 dark:text-slate-200">{note.flashcardEN[activeENFlashcard]?.front}</p>
                      </div>
                      {/* Back */}
                      <div className="absolute inset-0 [backface-visibility:hidden] bg-slate-700 dark:bg-slate-600 rounded-2xl shadow-lg p-6 flex flex-col justify-center items-center text-center [transform:rotateY(180deg)]">
                        <p className="text-lg font-black text-white">{note.flashcardEN[activeENFlashcard]?.back}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-center gap-2 mt-4">
                    {note.flashcardEN.map((_: any, i: number) => (
                      <button key={i} onClick={() => setActiveENFlashcard(i)} className={\`w-2.5 h-2.5 rounded-full transition-colors \${i === activeENFlashcard ? 'bg-slate-600' : 'bg-slate-300 dark:bg-slate-700'}\`} />
                    ))}
                  </div>
                </>
              ) : <EmptyFallback type="card" />}
            </div>
          </div>
        </div>
      </div>

      {/* 7. Glosari (Table format) */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
          <h3 className="text-xl font-black text-slate-800 dark:text-white flex items-center gap-2">
            <BookMarked className="w-6 h-6 text-purple-500 shrink-0" />
            Glosari
          </h3>
        </div>
        <div className="overflow-x-auto p-4 md:p-6 bg-slate-50/50 dark:bg-slate-900/30">
          {hasData(note.glosariBM) || hasData(note.glossaryEN) ? (
            <table className="w-full text-left border-collapse bg-white dark:bg-slate-800 rounded-2xl shadow-sm overflow-hidden">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-700">
                  <th className="p-4 font-bold text-slate-700 dark:text-slate-300 w-1/4">Terma (BM)</th>
                  <th className="p-4 font-bold text-slate-700 dark:text-slate-300 w-1/4">Term (EN)</th>
                  <th className="p-4 font-bold text-slate-700 dark:text-slate-300 w-1/2">Maksud / Meaning</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                {note.glosariBM?.map((g: any, idx: number) => {
                  const enMatch = note.glossaryEN?.[idx];
                  return (
                    <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="p-4 align-top">
                        <span className="inline-block px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 font-bold text-sm rounded-lg">
                          {g.term}
                        </span>
                      </td>
                      <td className="p-4 align-top">
                        {enMatch ? (
                          <span className="inline-block px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-sm rounded-lg">
                            {enMatch.term}
                          </span>
                        ) : '-'}
                      </td>
                      <td className="p-4 align-top text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        <div className="mb-2"><strong>BM:</strong> {g.definition}</div>
                        {enMatch && <div><strong>EN:</strong> {enMatch.definition}</div>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : <EmptyFallback type="card" />}
        </div>
      </div>
      
      {/* 12. Navigation (Bottom Bar) */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] dark:shadow-[0_-10px_40px_rgba(0,0,0,0.5)] z-40 px-4 py-3 sm:px-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-2 md:gap-4">
          <Link to={'/virtual-lab'} className="flex-1 flex flex-col items-center justify-center p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors group">
            <FlaskConical className="w-6 h-6 mb-1 group-hover:scale-110 transition-transform" />
            <span className="text-[10px] md:text-xs font-bold text-center leading-tight">Makmal</span>
          </Link>
          <button onClick={() => alert('Aktiviti module akan dilancarkan nanti.')} className="flex-1 flex flex-col items-center justify-center p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors group">
            <Puzzle className="w-6 h-6 mb-1 group-hover:scale-110 transition-transform" />
            <span className="text-[10px] md:text-xs font-bold text-center leading-tight">Aktiviti</span>
          </button>
          
          <div className="relative -top-8 px-2 flex-shrink-0">
             <button onClick={() => document.dispatchEvent(new CustomEvent('open-ai-tutor'))} className="bg-gradient-to-r from-indigo-500 to-purple-600 p-4 rounded-full shadow-xl shadow-indigo-300 dark:shadow-indigo-900/50 text-white hover:scale-110 transition-transform flex items-center justify-center group">
               <MessageSquare className="w-7 h-7" />
             </button>
          </div>

          <Link to={\`/quiz/\${year}/\${encodeURIComponent(topic || '')}\`} className="flex-1 flex flex-col items-center justify-center p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors group">
            <Play className="w-6 h-6 mb-1 group-hover:scale-110 transition-transform" />
            <span className="text-[10px] md:text-xs font-bold text-center leading-tight">Kuiz</span>
          </Link>
          <Link to={'/exam'} className="flex-1 flex flex-col items-center justify-center p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 transition-colors group">
            <FileText className="w-6 h-6 mb-1 group-hover:scale-110 transition-transform" />
            <span className="text-[10px] md:text-xs font-bold text-center leading-tight">Ujian</span>
          </Link>
        </div>
      </div>

    </div>
  );
}
`
fs.writeFileSync('src/pages/TopicNotes.tsx', content);
