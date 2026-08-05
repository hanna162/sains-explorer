import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { fetchYearData } from '../data/db';
import { LearningObject } from '../types';
import { ArrowLeft, Check, X, Award, HelpCircle, Star, Bot } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { playSound } from '../utils/audio';
import { AITutorEngine } from '../utils/aiTutorEngine';
import SvgRenderer from '../components/SvgRenderer';

export default function QuizEngine() {
  const { year, topic } = useParams();
  const navigate = useNavigate();
  const { language, addXP, addCoins, completeActivity, recordAttempt, soundEnabled, reducedMotion } = useStore();
  
  const [items, setItems] = useState<LearningObject[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  
  const [shake, setShake] = useState(false); // For error animation

  useEffect(() => {
    if (year && topic) {
      fetchYearData(parseInt(year)).then(data => {
        const topicItems = data.filter(d => d.topic === decodeURIComponent(topic));
        const shuffled = [...topicItems].sort(() => 0.5 - Math.random());
        setItems(shuffled.slice(0, 10));
        setLoading(false);
      });
    }
  }, [year, topic]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <motion.div 
          animate={reducedMotion ? {} : { rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full"
        />
      </div>
    );
  }

  if (items.length === 0) {
    return <div>No items found for this topic.</div>;
  }

  if (isCompleted) {
    return (
      <motion.div 
        initial={reducedMotion ? { opacity: 0 } : { scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="max-w-2xl mx-auto mt-12 bg-white dark:bg-slate-800 rounded-3xl p-10 border border-slate-200 dark:border-slate-700 text-center shadow-lg"
      >
        <motion.div 
          animate={reducedMotion ? {} : { y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-24 h-24 bg-yellow-100 dark:bg-yellow-900/50 rounded-full flex items-center justify-center mx-auto mb-6 relative"
        >
          <Award className="w-12 h-12 text-yellow-600 dark:text-yellow-400 relative z-10" />
          <motion.div 
            animate={reducedMotion ? {} : { scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute inset-0 bg-yellow-400 rounded-full blur-xl opacity-20"
          />
        </motion.div>
        
        <h2 className="text-3xl font-black text-slate-800 dark:text-white mb-2">
          {language === 'bm' ? 'Tahniah!' : 'Congratulations!'}
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-8">
          {language === 'bm' ? `Anda mendapat skor ${score}/${items.length}` : `You scored ${score}/${items.length}`}
        </p>
        
        <div className="flex gap-4 justify-center">
          <motion.button 
            whileHover={reducedMotion ? {} : { scale: 1.05 }}
            whileTap={reducedMotion ? {} : { scale: 0.95 }}
            onClick={() => {
              playSound('click', soundEnabled);
              navigate('/learn');
            }}
            className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl transition-colors shadow-lg shadow-indigo-200 dark:shadow-none"
          >
            {language === 'bm' ? 'Kembali' : 'Back'}
          </motion.button>
        </div>
      </motion.div>
    );
  }

  const currentItem = items[currentIndex];
  const question = language === 'bm' ? currentItem.question_bm : currentItem.question_en;
  const options = language === 'bm' ? currentItem.options_bm : currentItem.options_en;
  const hint = language === 'bm' ? currentItem.hint_bm : currentItem.hint_en;

  const handleAnswer = (index: number) => {
    if (isAnswered) return;
    
    setSelectedAnswer(index);
    setIsAnswered(true);
    
    const isCorrect = index === currentItem.correctAnswer;
    
    recordAttempt(currentItem.topic, isCorrect);

    if (isCorrect) {
      playSound('success', soundEnabled);
      setScore(s => s + 1);
      addXP(10);
      addCoins(5);
      
      if (!reducedMotion) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#4ade80', '#fbbf24', '#818cf8']
        });
      }
    } else {
      playSound('error', soundEnabled);
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  const nextQuestion = () => {
    playSound('click', soundEnabled);
    completeActivity(currentItem.id, currentItem.topic);
    
    if (currentIndex < items.length - 1) {
      setCurrentIndex(i => i + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setShowHint(false);
    } else {
      playSound('achievement', soundEnabled);
      if (!reducedMotion) {
        confetti({
          particleCount: 250,
          spread: 100,
          origin: { y: 0.3 }
        });
      }
      setIsCompleted(true);
    }
  };

  const tutorFeedback = isAnswered && selectedAnswer !== null
    ? AITutorEngine.getFeedback(selectedAnswer === currentItem.correctAnswer, currentItem, language)
    : null;

  return (
    <div className="max-w-3xl mx-auto pb-24">
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={() => { playSound('click', soundEnabled); navigate('/learn'); }}
          className="p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors shadow-sm"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        
        {/* Progress Bar */}
        <div className="flex-1 mx-6 h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-indigo-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${((currentIndex) / items.length) * 100}%` }}
            transition={{ type: "spring" as const, stiffness: 50, damping: 15 }}
          />
        </div>
        
        <div className="text-sm font-black text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-800 px-4 py-2 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm">
          {currentIndex + 1} / {items.length}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div 
          key={currentIndex}
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 20 }}
          animate={reducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className={`bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-10 border border-slate-200 dark:border-slate-700 shadow-sm ${shake && !reducedMotion ? 'animate-shake' : ''}`}
        >
          <div className="flex justify-between items-start mb-6">
            <div className="inline-block px-4 py-1.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-black rounded-full uppercase tracking-wider mb-4 border border-indigo-100 dark:border-indigo-800">
              {currentItem.tags.join(', ')}
            </div>
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => { playSound('click', soundEnabled); setShowHint(!showHint); }}
              className="p-2 text-slate-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/20 rounded-full transition-colors"
              title="Hint"
            >
              <HelpCircle className="w-6 h-6" />
            </motion.button>
          </div>

          {currentItem.svgReference && <SvgRenderer svgId={currentItem.svgReference} />}
          <h2 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white mb-8 leading-tight">
            {question}
          </h2>

          <AnimatePresence>
            {showHint && hint && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="mb-6 p-4 bg-amber-50 dark:bg-amber-900/20 text-amber-800 dark:text-amber-200 rounded-xl text-sm font-medium border border-amber-200 dark:border-amber-800 flex items-start gap-3">
                  <span className="text-xl">💡</span> 
                  <span>{hint}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="space-y-3">
            {(!options || options.length === 0) ? (
              <div className="p-8 border-2 border-dashed border-indigo-200 dark:border-indigo-800 rounded-2xl bg-indigo-50/50 dark:bg-indigo-900/10 text-center">
                <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300 mb-2">
                  Interactive Activity
                </h3>
                <p className="text-slate-500 text-sm mb-6 max-w-md mx-auto">
                  {language === 'bm' 
                    ? 'Aktiviti ini memerlukan interaksi drag & drop atau simulasi visual. Sila klik butang di bawah untuk mensimulasikan penyelesaian.'
                    : 'This activity requires drag & drop or visual simulation. Click the button below to simulate completion.'}
                </p>
                <motion.button
                  whileHover={!isAnswered ? { scale: 1.02 } : {}}
                  whileTap={!isAnswered ? { scale: 0.98 } : {}}
                  onClick={() => handleAnswer(0)}
                  disabled={isAnswered}
                  className={`px-6 py-3 rounded-xl font-bold transition-all ${
                    isAnswered 
                      ? 'bg-emerald-100 text-emerald-700 cursor-not-allowed'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-200 dark:shadow-none'
                  }`}
                >
                  {isAnswered ? (language === 'bm' ? 'Selesai!' : 'Done!') : (language === 'bm' ? 'Simulasi Selesai' : 'Simulate Completion')}
                </motion.button>
              </div>
            ) : (
              options.map((opt, idx) => {
                let btnClass = "w-full text-left p-5 rounded-2xl border-2 font-bold transition-all relative overflow-hidden focus:outline-none ";
                
                if (!isAnswered) {
                  btnClass += "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-indigo-400 hover:bg-indigo-50/50 dark:hover:bg-indigo-900/20 text-slate-700 dark:text-slate-200 hover:shadow-md";
                } else {
                  if (idx === currentItem.correctAnswer) {
                    btnClass += "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 shadow-lg shadow-emerald-100 dark:shadow-none scale-[1.02] z-10";
                  } else if (idx === selectedAnswer) {
                    btnClass += "border-rose-400 bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 opacity-90";
                  } else {
                    btnClass += "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-400 dark:text-slate-500 opacity-50";
                  }
                }

                return (
                  <motion.button 
                    key={idx}
                    whileHover={!isAnswered && !reducedMotion ? { scale: 1.01, x: 4 } : {}}
                    whileTap={!isAnswered && !reducedMotion ? { scale: 0.98 } : {}}
                    onClick={() => handleAnswer(idx)}
                    disabled={isAnswered}
                    className={btnClass}
                  >
                    <div className="flex justify-between items-center relative z-10">
                      <span className="text-lg">{opt}</span>
                      {isAnswered && idx === currentItem.correctAnswer && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" as const }}>
                          <Check className="w-6 h-6 text-emerald-500 drop-shadow-sm" />
                        </motion.div>
                      )}
                      {isAnswered && idx === selectedAnswer && idx !== currentItem.correctAnswer && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" as const }}>
                          <X className="w-6 h-6 text-rose-500" />
                        </motion.div>
                      )}
                    </div>
                  </motion.button>
                );
              })
            )}
          </div>

          <AnimatePresence>
            {isAnswered && tutorFeedback && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8"
              >
                {/* AI Tutor Feedback Card */}
                <div className={`p-6 rounded-2xl mb-6 border-2 relative overflow-hidden ${
                  selectedAnswer === currentItem.correctAnswer 
                    ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                    : 'bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
                }`}>
                  <div className="flex items-start gap-4 relative z-10">
                    <div className="p-3 rounded-full shrink-0 bg-white/50 dark:bg-black/20 text-indigo-600 dark:text-indigo-400">
                      <Bot className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-black text-lg mb-2">
                        {tutorFeedback.message}
                      </p>
                      <p className="text-sm opacity-90 leading-relaxed font-medium whitespace-pre-wrap">
                        {tutorFeedback.explanation}
                      </p>
                    </div>
                  </div>
                </div>
                
                <motion.button 
                  whileHover={!reducedMotion ? { scale: 1.02 } : {}}
                  whileTap={!reducedMotion ? { scale: 0.98 } : {}}
                  onClick={nextQuestion}
                  className="w-full py-5 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl transition-colors text-xl shadow-lg shadow-indigo-200 dark:shadow-none flex items-center justify-center gap-2"
                >
                  {language === 'bm' ? 'Seterusnya' : 'Continue'}
                  <ArrowLeft className="w-6 h-6 rotate-180" />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
