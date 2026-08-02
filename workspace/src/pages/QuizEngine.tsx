import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { fetchYearData } from '../data/db';
import { LearningObject } from '../types';
import { ArrowLeft, Check, X, Award, HelpCircle } from 'lucide-react';

export default function QuizEngine() {
  const { year, topic } = useParams();
  const navigate = useNavigate();
  const { language, addXP, addCoins, completeActivity } = useStore();
  
  const [items, setItems] = useState<LearningObject[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (year && topic) {
      fetchYearData(parseInt(year)).then(data => {
        const topicItems = data.filter(d => d.topic === decodeURIComponent(topic));
        // Simple random shuffle and pick 10 items for the quiz
        const shuffled = [...topicItems].sort(() => 0.5 - Math.random());
        setItems(shuffled.slice(0, 10));
        setLoading(false);
      });
    }
  }, [year, topic]);

  if (loading) {
    return <div className="flex justify-center items-center h-64"><div className="w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div></div>;
  }

  if (items.length === 0) {
    return <div>No items found for this topic.</div>;
  }

  if (isCompleted) {
    return (
      <div className="max-w-2xl mx-auto mt-12 bg-white dark:bg-slate-800 rounded-3xl p-10 border border-slate-200 dark:border-slate-700 text-center shadow-lg">
        <div className="w-24 h-24 bg-yellow-100 dark:bg-yellow-900/50 rounded-full flex items-center justify-center mx-auto mb-6">
          <Award className="w-12 h-12 text-yellow-600 dark:text-yellow-400" />
        </div>
        <h2 className="text-3xl font-black text-slate-800 dark:text-white mb-2">
          {language === 'bm' ? 'Tahniah!' : 'Congratulations!'}
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-8">
          {language === 'bm' ? `Anda mendapat skor ${score}/${items.length}` : `You scored ${score}/${items.length}`}
        </p>
        
        <div className="flex gap-4 justify-center">
          <button 
            onClick={() => navigate('/learn')}
            className="px-6 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
          >
            {language === 'bm' ? 'Kembali' : 'Back'}
          </button>
        </div>
      </div>
    );
  }

  const currentItem = items[currentIndex];
  
  const question = language === 'bm' ? currentItem.question_bm : currentItem.question_en;
  const options = language === 'bm' ? currentItem.options_bm : currentItem.options_en;
  const explanation = language === 'bm' ? currentItem.explanation_bm : currentItem.explanation_en;
  const hint = language === 'bm' ? currentItem.hint_bm : currentItem.hint_en;

  const handleAnswer = (index: number) => {
    if (isAnswered) return;
    
    setSelectedAnswer(index);
    setIsAnswered(true);
    
    const isCorrect = index === currentItem.correctAnswer;
    if (isCorrect) {
      setScore(s => s + 1);
      // Give rewards
      addXP(10);
      addCoins(5);
    }
  };

  const nextQuestion = () => {
    completeActivity(currentItem.id, currentItem.topic);
    
    if (currentIndex < items.length - 1) {
      setCurrentIndex(i => i + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setShowHint(false);
    } else {
      setIsCompleted(true);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={() => navigate('/learn')}
          className="p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="text-sm font-bold text-slate-500 dark:text-slate-400">
          {currentIndex + 1} / {items.length}
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-10 border border-slate-200 dark:border-slate-700 shadow-sm">
        <div className="flex justify-between items-start mb-6">
          <div className="inline-block px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-bold rounded-full uppercase tracking-wider mb-4">
            {currentItem.tags.join(', ')}
          </div>
          <button 
            onClick={() => setShowHint(!showHint)}
            className="text-slate-400 hover:text-amber-500 transition-colors"
            title="Hint"
          >
            <HelpCircle className="w-6 h-6" />
          </button>
        </div>

        <h2 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white mb-8 leading-tight">
          {question}
        </h2>

        {showHint && hint && (
          <div className="mb-6 p-4 bg-amber-50 dark:bg-amber-900/20 text-amber-800 dark:text-amber-200 rounded-xl text-sm font-medium border border-amber-200 dark:border-amber-800">
            💡 Hint: {hint}
          </div>
        )}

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
                  ? 'Aktiviti ini memerlukan interaksi drag & drop atau simulasi visual. Sila klik butang di bawah untuk mensimulasikan penyelesaian aktiviti ini.'
                  : 'This activity requires drag & drop or visual simulation. Click the button below to simulate completing this activity.'}
              </p>
              <button
                onClick={() => handleAnswer(0)}
                disabled={isAnswered}
                className={`px-6 py-3 rounded-xl font-bold transition-all ${
                  isAnswered 
                    ? 'bg-emerald-100 text-emerald-700 cursor-not-allowed'
                    : 'bg-indigo-600 text-white hover:bg-indigo-700'
                }`}
              >
                {isAnswered ? (language === 'bm' ? 'Selesai!' : 'Done!') : (language === 'bm' ? 'Simulasi Selesai' : 'Simulate Completion')}
              </button>
            </div>
          ) : (
            options.map((opt, idx) => {
              let btnClass = "w-full text-left p-4 rounded-2xl border-2 font-medium transition-all ";
              
              if (!isAnswered) {
                btnClass += "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 text-slate-700 dark:text-slate-200";
              } else {
                if (idx === currentItem.correctAnswer) {
                  btnClass += "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300";
                } else if (idx === selectedAnswer) {
                  btnClass += "border-red-500 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300";
                } else {
                  btnClass += "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-400 dark:text-slate-500 opacity-50";
                }
              }

              return (
                <button 
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  disabled={isAnswered}
                  className={btnClass}
                >
                  <div className="flex justify-between items-center">
                    <span>{opt}</span>
                    {isAnswered && idx === currentItem.correctAnswer && <Check className="w-5 h-5 text-emerald-500" />}
                    {isAnswered && idx === selectedAnswer && idx !== currentItem.correctAnswer && <X className="w-5 h-5 text-red-500" />}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {isAnswered && (
          <div className="mt-8 animate-in fade-in slide-in-from-bottom-4">
            <div className={`p-5 rounded-2xl mb-6 border ${
              selectedAnswer === currentItem.correctAnswer 
                ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200'
            }`}>
              <p className="font-bold mb-2">
                {selectedAnswer === currentItem.correctAnswer 
                  ? (language === 'bm' ? 'Betul!' : 'Correct!') 
                  : (language === 'bm' ? 'Salah!' : 'Incorrect!')}
              </p>
              <p className="text-sm opacity-90">{explanation}</p>
            </div>
            
            <button 
              onClick={nextQuestion}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl transition-colors text-lg"
            >
              {language === 'bm' ? 'Seterusnya' : 'Next'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
