import React, { useState, useEffect, useRef } from 'react';
import { Bot, X, Send, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../store/useStore';
import { AITutorEngine } from '../utils/aiTutorEngine';
import { fetchAllData } from '../data/db';
import { LearningObject } from '../types';

export default function AITutorChat() {
  const { language, soundEnabled, reducedMotion } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'tutor', content: string }[]>([]);
  const [db, setDb] = useState<LearningObject[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  
  useEffect(() => {
    const handleOpenTutor = () => {
      setIsOpen(true);
      if (messages.length === 0) {
        setMessages([{
          role: 'tutor',
          content: language === 'bm' 
            ? "Hai! Saya AI Science Tutor anda. Ada soalan tentang sains? Tanya saja saya!"
            : "Hi! I am your AI Science Tutor. Have any questions about science? Just ask me!"
        }]);
      }
    };
    
    document.addEventListener('open-ai-tutor', handleOpenTutor);
    return () => document.removeEventListener('open-ai-tutor', handleOpenTutor);
  }, [language, messages.length]);

  useEffect(() => {
    fetchAllData().then(setDb);
  }, []);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const toggleOpen = () => {
    setIsOpen(!isOpen);
    if (!isOpen && messages.length === 0) {
      setMessages([{
        role: 'tutor',
        content: language === 'bm' 
          ? "Hai! Saya AI Science Tutor anda. Ada soalan tentang sains? Tanya saja saya!"
          : "Hi! I am your AI Science Tutor. Have any questions about science? Just ask me!"
      }]);
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    const userMessage = query.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setQuery('');

    // Simulate thinking
    setTimeout(() => {
      const response = AITutorEngine.askQuestion(userMessage, db, language);
      setMessages(prev => [...prev, { role: 'tutor', content: response }]);
    }, 500);
  };

  return (
    <>
      {/* Floating Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <motion.button
          whileHover={reducedMotion ? {} : { scale: 1.1 }}
          whileTap={reducedMotion ? {} : { scale: 0.9 }}
          onClick={toggleOpen}
          className="w-16 h-16 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full flex items-center justify-center shadow-2xl relative overflow-hidden"
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div key="close" initial={{ opacity: 0, rotate: -90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 90 }}>
                <X className="w-8 h-8" />
              </motion.div>
            ) : (
              <motion.div key="bot" initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0 }}>
                <Bot className="w-8 h-8" />
                <div className="absolute top-1 right-1 w-3 h-3 bg-red-500 rounded-full animate-ping" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.9 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-28 right-6 w-80 md:w-96 bg-white dark:bg-slate-800 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 z-50 flex flex-col overflow-hidden"
            style={{ maxHeight: 'calc(100vh - 150px)', height: '500px' }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 text-white flex items-center gap-3 shrink-0">
              <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-black text-lg">AI Science Tutor</h3>
                <p className="text-xs text-indigo-100 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Offline Engine Active
                </p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-900/50">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                    msg.role === 'user' 
                      ? 'bg-indigo-600 text-white rounded-tr-sm' 
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-tl-sm shadow-sm'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-3 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 shrink-0">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={language === 'bm' ? 'Tanya soalan sains...' : 'Ask a science question...'}
                  className="flex-1 bg-slate-100 dark:bg-slate-900 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 text-slate-800 dark:text-slate-200 outline-none"
                />
                <button
                  type="submit"
                  disabled={!query.trim()}
                  className="p-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
