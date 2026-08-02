import React from 'react';
import { useStore } from '../store/useStore';
import { Settings, User, Volume2, VolumeX, Sun, Moon, Type, Globe, Coins, Star, Flame, EyeOff, Eye, ArrowLeft, Home } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { playSound } from '../utils/audio';

export default function Navbar() {
  const { role, progress, language, toggleLanguage, theme, setTheme, textSize, setTextSize, soundEnabled, toggleSound, reducedMotion, toggleReducedMotion } = useStore();
  const navigate = useNavigate();
  const location = useLocation();

  const isHome = ['/dashboard', '/teacher-dashboard', '/parent-dashboard'].includes(location.pathname);
  
  const handleBack = () => {
    if (window.history.length > 2) {
      navigate(-1);
    } else {
      navigate(role === 'guru' ? '/teacher-dashboard' : role === 'ibubapa' ? '/parent-dashboard' : '/dashboard');
    }
  };


  const iconClass = "p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 active:scale-95";

  return (
    <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 h-16 flex items-center justify-between px-4 md:px-8 shrink-0 relative z-20">
      <div className="flex items-center gap-4">
        
        {!isHome && (
          <button 
            onClick={handleBack}
            className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center mr-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 rounded-full transition-colors text-slate-600 dark:text-slate-300 active:scale-95"
            title="Kembali"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}

        <h2 className="font-black text-lg hidden sm:block text-slate-800 dark:text-white">
          {role === 'murid' ? 'Dashboard Murid' : role === 'guru' ? 'Dashboard Guru' : 'Dashboard Ibu Bapa'}
        </h2>
      </div>

      <div className="flex items-center gap-2 sm:gap-6">
        <div className="hidden sm:flex items-center gap-4 text-sm font-black text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-900/50 px-4 py-1.5 rounded-full border border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-1.5 text-orange-500">
            <Flame className="w-4 h-4" />
            <span>{progress.dailyStreak}</span>
          </div>
          <div className="w-px h-4 bg-slate-300 dark:bg-slate-700" />
          <div className="flex items-center gap-1.5 text-amber-500">
            <Coins className="w-4 h-4" />
            <motion.span key={progress.coins} initial={{y:-10, opacity:0}} animate={{y:0, opacity:1}}>{progress.coins}</motion.span>
          </div>
          <div className="w-px h-4 bg-slate-300 dark:bg-slate-700" />
          <div className="flex items-center gap-1.5 text-blue-500">
            <Star className="w-4 h-4" />
            <span>Lvl {progress.level}</span>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button onClick={() => { playSound('click', soundEnabled); toggleSound(); }} className={iconClass} title="Toggle Sound">
            {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5 text-slate-400" />}
          </button>
          
          <button onClick={() => { playSound('click', soundEnabled); toggleReducedMotion(); }} className={iconClass} title="Toggle Reduced Motion">
            {reducedMotion ? <EyeOff className="w-5 h-5 text-slate-400" /> : <Eye className="w-5 h-5" />}
          </button>

          <button onClick={() => { playSound('click', soundEnabled); toggleLanguage(); }} className={iconClass} title="Toggle Language">
            <Globe className="w-5 h-5" />
          </button>
          
          <button onClick={() => { playSound('click', soundEnabled); setTheme(theme === 'light' ? 'dark' : theme === 'dark' ? 'high-contrast' : 'light'); }} className={iconClass} title="Toggle Theme">
            {theme === 'light' ? <Sun className="w-5 h-5" /> : theme === 'dark' ? <Moon className="w-5 h-5" /> : <Settings className="w-5 h-5" />}
          </button>

          <Link to="/profile" onClick={() => playSound('click', soundEnabled)} className="ml-2 w-9 h-9 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-black transition-transform hover:scale-105 active:scale-95 border-2 border-transparent hover:border-indigo-200 dark:hover:border-indigo-800">
            <User className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
