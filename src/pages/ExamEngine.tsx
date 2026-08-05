import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../store/useStore';
import { fetchAllData, fetchYearData } from '../data/db';
import { LearningObject } from '../types';
import SvgRenderer from '../components/SvgRenderer';
import { 
  FileText, Clock, Target, ArrowRight, ArrowLeft, Flag, CheckCircle2, 
  XCircle, Play, Download, BarChart3
} from 'lucide-react';

type ExamPhase = 'setup' | 'loading' | 'running' | 'review' | 'results';
type Difficulty = 'Mudah' | 'Sederhana' | 'Sukar' | 'Campuran';

const EXAM_COUNTS = [10, 20, 30, 40, 50];

export default function ExamEngine() {
  const { language, reducedMotion, recordAttempt, addXP } = useStore();
  
  const [phase, setPhase] = useState<ExamPhase>('setup');
  
  // Setup State
  const [year, setYear] = useState<number | 'all'>('all');
  const [topic, setTopic] = useState<string | 'all'>('all');
  const [count, setCount] = useState<number>(20);
  const [difficulty, setDifficulty] = useState<Difficulty>('Campuran');
  const [mode, setMode] = useState('Peperiksaan');
  
  const [availableTopics, setAvailableTopics] = useState<string[]>([]);
  const [loadingTopics, setLoadingTopics] = useState(false);
  
  // Exam State
  const [questions, setQuestions] = useState<LearningObject[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flags, setFlags] = useState<Record<number, boolean>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(0); // in seconds
  const [timeSpent, setTimeSpent] = useState(0);
  const timerRef = useRef<number | null>(null);

  // Load Topics dynamically based on Year selection
  useEffect(() => {
    let isMounted = true;
    const loadTopics = async () => {
      setLoadingTopics(true);
      try {
        const data = year === 'all' ? await fetchAllData() : await fetchYearData(year);
        if (!isMounted) return;
        const uniqueTopics = Array.from(new Set(data.map(d => d.topic))).sort();
        setAvailableTopics(uniqueTopics);
        setTopic('all'); // Reset topic when year changes
      } catch (error) {
        console.error(error);
      } finally {
        if (isMounted) setLoadingTopics(false);
      }
    };
    loadTopics();
    return () => { isMounted = false; };
  }, [year]);

  // Generate Exam
  const handleStart = async () => {
    setPhase('loading');
    try {
      let data = year === 'all' ? await fetchAllData() : await fetchYearData(year);
      
      // Filter by Topic
      if (topic !== 'all') {
        data = data.filter(d => d.topic === topic);
      }
      
      // Filter by Difficulty
      if (difficulty !== 'Campuran') {
        const dfMap: Record<string, string> = { 'Mudah': '1', 'Sederhana': '2', 'Sukar': '3' };
        data = data.filter(d => d.difficulty === dfMap[difficulty]);
      }
      
      // Shuffle & Slice
      // Ensure no repeats (already satisfied if we just slice from a shuffled unique list)
      // Actually we just randomly pick 'count' items
      const shuffled = [...data].sort(() => 0.5 - Math.random());
      const selected = shuffled.slice(0, count);
      
      if (selected.length === 0) {
        alert(language === 'bm' ? 'Tiada soalan ditemui untuk pilihan ini.' : 'No questions found for this selection.');
        setPhase('setup');
        return;
      }
      
      setQuestions(selected);
      setAnswers({});
      setFlags({});
      setCurrentIndex(0);
      setTimeSpent(0);
      
      // 1.5 minutes per question
      setTimeRemaining(selected.length * 90);
      setPhase('running');
    } catch (err) {
      console.error(err);
      setPhase('setup');
    }
  };

  // Timer logic
  useEffect(() => {
    if (phase === 'running') {
      timerRef.current = window.setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handleFinish();
            return 0;
          }
          return prev - 1;
        });
        setTimeSpent(prev => prev + 1);
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [phase]);

  const handleFinish = () => {
    setPhase('results');
    
    // Update store stats for PBD and level
    questions.forEach((q, idx) => {
      const isCorrect = answers[idx] === q.correctAnswer;
      recordAttempt(q.topic, isCorrect);
    });
    
    // Add XP based on correct answers
    const correctCount = questions.filter((q, idx) => answers[idx] === q.correctAnswer).length;
    addXP(correctCount * 10);
  };

  const handleSelectOption = (optIdx: number) => {
    setAnswers({ ...answers, [currentIndex]: optIdx });
  };

  const handleToggleFlag = () => {
    setFlags({ ...flags, [currentIndex]: !flags[currentIndex] });
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const getGrade = (percentage: number) => {
    if (percentage >= 80) return 'A';
    if (percentage >= 65) return 'B';
    if (percentage >= 50) return 'C';
    if (percentage >= 40) return 'D';
    return 'E';
  };

  const exportResults = (type: 'csv' | 'pdf') => {
    if (type === 'csv') {
      let csv = 'No,Topic,Standard,Correct\n';
      questions.forEach((q, i) => {
        const isCorrect = answers[i] === q.correctAnswer;
        csv += `${i + 1},"${q.topic}","${q.standardKandungan}",${isCorrect ? 'Yes' : 'No'}\n`;
      });
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `exam_results_${new Date().getTime()}.csv`;
      a.click();
    } else {
      window.print();
    }
  };

  // Views
  if (phase === 'setup' || phase === 'loading') {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto py-8">
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center gap-4 mb-8 pb-8 border-b border-slate-200 dark:border-slate-700">
            <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/50 rounded-2xl flex items-center justify-center">
              <FileText className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <h1 className="text-3xl font-black text-slate-800 dark:text-white">Exam Engine</h1>
              <p className="text-slate-500 dark:text-slate-400">Jana kertas peperiksaan mengikut keperluan anda.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">

            <div className="space-y-2">
              <label className="font-bold text-slate-700 dark:text-slate-300">Mod Peperiksaan</label>
              <select 
                value={mode}
                onChange={e => setMode(e.target.value)}
                className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white"
              >
                <option value="Latihan">Latihan</option>
                <option value="Ujian">Ujian</option>
                <option value="Peperiksaan">Peperiksaan</option>
                <option value="Ulang Kaji">Ulang Kaji</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="font-bold text-slate-700 dark:text-slate-300">Tahun</label>
              <select 
                value={year}
                onChange={e => setYear(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white"
              >
                <option value="all">Semua Tahun</option>
                {[1, 2, 3, 4, 5, 6].map(y => <option key={y} value={y}>Tahun {y}</option>)}
              </select>
            </div>

            <div className="space-y-2">
              <label className="font-bold text-slate-700 dark:text-slate-300">Topik</label>
              <select 
                value={topic}
                onChange={e => setTopic(e.target.value)}
                disabled={loadingTopics}
                className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white disabled:opacity-50"
              >
                <option value="all">Semua Topik</option>
                {availableTopics.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div className="space-y-2">
              <label className="font-bold text-slate-700 dark:text-slate-300">Bilangan Soalan</label>
              <div className="flex flex-wrap gap-2">
                {EXAM_COUNTS.map(c => (
                  <button
                    key={c}
                    onClick={() => setCount(c)}
                    className={`flex-1 py-3 rounded-xl font-bold transition-colors ${count === c ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-bold text-slate-700 dark:text-slate-300">Tahap Kesukaran</label>
              <select 
                value={difficulty}
                onChange={e => setDifficulty(e.target.value as Difficulty)}
                className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white"
              >
                <option value="Campuran">Campuran</option>
                <option value="Mudah">Mudah</option>
                <option value="Sederhana">Sederhana</option>
                <option value="Sukar">Sukar</option>
              </select>
            </div>
          </div>

          <button 
            onClick={handleStart}
            disabled={phase === 'loading'}
            className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-black text-lg transition-colors flex items-center justify-center gap-2"
          >
            {phase === 'loading' ? <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" /> : <Play className="w-6 h-6 fill-current" />}
            {language === 'bm' ? 'Mula Peperiksaan' : 'Start Exam'}
          </button>
        </div>
      </motion.div>
    );
  }

  if (phase === 'running' || phase === 'review') {
    const q = questions[currentIndex];
    
    return (
      <div className="flex h-full max-h-[85vh] gap-6">
        {/* Main Area */}
        <div className="flex-1 flex flex-col bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-700 shrink-0">
            <div className="flex items-center gap-4">
              <span className="font-black text-xl text-slate-800 dark:text-white">Soalan {currentIndex + 1} / {questions.length}</span>
              <span className="text-sm font-bold bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400 px-3 py-1 rounded-full">{q.topic}</span>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={handleToggleFlag}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-colors ${flags[currentIndex] ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/30' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700'}`}
              >
                <Flag className={`w-5 h-5 ${flags[currentIndex] ? 'fill-current' : ''}`} />
                Flag
              </button>
              <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-black ${timeRemaining < 60 ? 'bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400 animate-pulse' : 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400'}`}>
                <Clock className="w-5 h-5" />
                {formatTime(timeRemaining)}
              </div>
            </div>
          </div>
          
          {/* Question Content */}
          <div className="flex-1 overflow-y-auto p-8">
            {q.svgReference && <SvgRenderer svgId={q.svgReference} />}
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white leading-relaxed mb-8">
              {language === 'bm' ? q.question_bm : q.question_en}
            </h2>
            
            <div className="space-y-3">
              {(language === 'bm' ? q.options_bm : q.options_en).map((opt, idx) => {
                const isSelected = answers[currentIndex] === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left p-5 rounded-2xl border-2 transition-all font-bold ${
                      isSelected 
                        ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300' 
                        : 'border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span className="inline-block w-8 font-black opacity-50">{String.fromCharCode(65 + idx)}.</span>
                    {opt}
                  </button>
                )
              })}
            </div>
          </div>
          
          {/* Footer Controls */}
          <div className="p-6 border-t border-slate-200 dark:border-slate-700 shrink-0 flex justify-between items-center bg-slate-50 dark:bg-slate-900/50">
            <button 
              onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
              disabled={currentIndex === 0}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 disabled:opacity-50 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              {language === 'bm' ? 'Sebelum' : 'Previous'}
            </button>
            
            {currentIndex === questions.length - 1 ? (
              <button 
                onClick={() => setPhase('review')}
                className="flex items-center gap-2 px-8 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-black transition-colors"
              >
                {language === 'bm' ? 'Semak Jawapan' : 'Review Answers'}
              </button>
            ) : (
              <button 
                onClick={() => setCurrentIndex(Math.min(questions.length - 1, currentIndex + 1))}
                className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-colors"
              >
                {language === 'bm' ? 'Seterusnya' : 'Next'}
                <ArrowRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Sidebar Nav */}
        <div className="w-64 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 flex flex-col shadow-sm">
          <div className="p-4 border-b border-slate-200 dark:border-slate-700 font-black text-slate-700 dark:text-slate-300 text-center">
            {language === 'bm' ? 'Navigasi Soalan' : 'Question Navigation'}
          </div>
          <div className="p-4 grid grid-cols-4 gap-2 overflow-y-auto flex-1">
            {questions.map((_, idx) => {
              const isAnswered = answers[idx] !== undefined;
              const isFlagged = flags[idx];
              const isCurrent = currentIndex === idx;
              
              let btnClass = 'bg-slate-100 text-slate-500 dark:bg-slate-900 dark:text-slate-500';
              if (isCurrent) btnClass = 'bg-indigo-600 text-white ring-2 ring-indigo-300 ring-offset-2 dark:ring-offset-slate-800';
              else if (isFlagged) btnClass = 'bg-amber-100 text-amber-600 border border-amber-300 dark:bg-amber-900/30 dark:border-amber-700/50';
              else if (isAnswered) btnClass = 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400';

              return (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm transition-all ${btnClass}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          
          {phase === 'review' && (
            <div className="p-4 border-t border-slate-200 dark:border-slate-700">
              <button 
                onClick={handleFinish}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-black transition-colors"
              >
                Hantar Sekarang
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (phase === 'results') {
    const correctAnswers = questions.filter((q, i) => answers[i] === q.correctAnswer).length;
    const percentage = (correctAnswers / questions.length) * 100;
    const grade = getGrade(percentage);
    
    // Topic Analysis
    const topicAnalysis: Record<string, { correct: number, total: number }> = {};
    questions.forEach((q, i) => {
      if (!topicAnalysis[q.topic]) topicAnalysis[q.topic] = { correct: 0, total: 0 };
      topicAnalysis[q.topic].total++;
      if (answers[i] === q.correctAnswer) topicAnalysis[q.topic].correct++;
    });

    return (
      <div className="max-w-6xl mx-auto space-y-8 print:block print:w-full print:m-0">
        {/* Results Header */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row gap-8 items-center justify-between">
          <div>
            <h1 className="text-3xl font-black text-slate-800 dark:text-white mb-2">Keputusan Peperiksaan</h1>
            <p className="text-slate-500 font-medium flex gap-4">
              <span>{questions.length} Soalan</span>
              <span>Masa: {formatTime(timeSpent)}</span>
            </p>
          </div>
          
          <div className="flex gap-4">
            <div className="text-center">
              <div className="text-4xl font-black text-indigo-600 dark:text-indigo-400">{percentage.toFixed(0)}%</div>
              <div className="text-xs font-bold text-slate-400 uppercase mt-1">Markah</div>
            </div>
            <div className="w-px bg-slate-200 dark:bg-slate-700" />
            <div className="text-center">
              <div className="text-4xl font-black text-emerald-500">{grade}</div>
              <div className="text-xs font-bold text-slate-400 uppercase mt-1">Gred</div>
            </div>
          </div>

          <div className="flex gap-2 print:hidden">
            <button onClick={() => exportResults('csv')} className="p-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl transition-colors">
              <Download className="w-5 h-5" />
            </button>
            <button onClick={() => exportResults('pdf')} className="p-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl transition-colors">
              <FileText className="w-5 h-5" />
            </button>
            <button onClick={() => setPhase('setup')} className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-colors">
              Tamat
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Detailed Question Review */}
          <div className="lg:col-span-2 space-y-4 print:col-span-3">
            <h2 className="text-xl font-black text-slate-800 dark:text-white flex items-center gap-2 mb-6">
              <CheckCircle2 className="w-6 h-6 text-indigo-500" /> Semakan Jawapan
            </h2>
            
            {questions.map((q, idx) => {
              const isCorrect = answers[idx] === q.correctAnswer;
              const isSkipped = answers[idx] === undefined;
              return (
                <div key={idx} className={`p-6 rounded-2xl border ${isCorrect ? 'border-emerald-200 bg-emerald-50 dark:bg-emerald-900/10 dark:border-emerald-900/30' : isSkipped ? 'border-slate-200 bg-slate-50 dark:bg-slate-900/50' : 'border-rose-200 bg-rose-50 dark:bg-rose-900/10 dark:border-rose-900/30'}`}>
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 mt-1">
                      {isCorrect ? <CheckCircle2 className="w-6 h-6 text-emerald-500" /> : <XCircle className="w-6 h-6 text-rose-500" />}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-2">Soalan {idx + 1} &bull; {q.topic}</div>
                      {q.svgReference && <SvgRenderer svgId={q.svgReference} />}
                      <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">{language === 'bm' ? q.question_bm : q.question_en}</h3>
                      
                      <div className="space-y-2">
                        {(language === 'bm' ? q.options_bm : q.options_en).map((opt, optIdx) => {
                          const isSelected = answers[idx] === optIdx;
                          const isActualCorrect = q.correctAnswer === optIdx;
                          let optClass = 'text-slate-600 dark:text-slate-400';
                          if (isActualCorrect) optClass = 'font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30 px-3 py-1 rounded-lg';
                          else if (isSelected && !isActualCorrect) optClass = 'font-bold text-rose-600 dark:text-rose-400 line-through';
                          
                          return (
                            <div key={optIdx} className={`flex items-center gap-2 ${optClass}`}>
                              <span>{String.fromCharCode(65 + optIdx)}.</span>
                              {opt}
                            </div>
                          );
                        })}
                      </div>

                      {!isCorrect && q.explanation_bm && (
                        <div className="mt-4 p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                          <div className="text-sm font-bold text-indigo-600 dark:text-indigo-400 mb-1">Penerangan AI Tutor</div>
                          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{language === 'bm' ? q.explanation_bm : q.explanation_en}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Sidebar Analytics */}
          <div className="space-y-6 print:hidden">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm">
              <h3 className="text-lg font-black text-slate-800 dark:text-white mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-indigo-500" /> Analisis Topik
              </h3>
              <div className="space-y-4">
                {Object.entries(topicAnalysis).map(([tName, stat]) => {
                  const perc = (stat.correct / stat.total) * 100;
                  return (
                    <div key={tName}>
                      <div className="flex justify-between text-sm font-bold mb-1">
                        <span className="text-slate-700 dark:text-slate-300 line-clamp-1">{tName}</span>
                        <span className={perc >= 80 ? 'text-emerald-500' : perc >= 50 ? 'text-amber-500' : 'text-rose-500'}>{perc.toFixed(0)}%</span>
                      </div>
                      <div className="h-2 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
                        <div className={`h-full ${perc >= 80 ? 'bg-emerald-500' : perc >= 50 ? 'bg-amber-500' : 'bg-rose-500'}`} style={{ width: `${perc}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-indigo-600 p-6 rounded-3xl text-white shadow-lg">
              <h3 className="text-lg font-black mb-2 flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-white text-indigo-600 flex items-center justify-center text-xs font-black">AI</div>
                Cadangan Ulang Kaji
              </h3>
              <p className="text-sm font-medium text-indigo-100 leading-relaxed mb-4">
                Berdasarkan keputusan ini, anda disarankan untuk fokus kepada topik <span className="font-bold text-white border-b border-dashed">
                  {Object.entries(topicAnalysis).sort((a,b) => (a[1].correct/a[1].total) - (b[1].correct/b[1].total))[0]?.[0] || 'semua'}
                </span>. Cuba latihan tambahan di Laluan Belajar.
              </p>
              <button onClick={() => setPhase('setup')} className="w-full py-2 bg-white text-indigo-600 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-colors">
                Ambil Ujian Lagi
              </button>
            </div>
          </div>

        </div>
      </div>
    );
  }

  return null;
}
