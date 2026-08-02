import React from 'react';
import { useStore } from '../store/useStore';
import { Settings, User, LogOut, Sun, Moon, Type, Globe, Coins, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const { role, progress, language, toggleLanguage, theme, setTheme, textSize, setTextSize } = useStore();

  return (
    <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 h-16 flex items-center justify-between px-4 md:px-8 shrink-0">
      <div className="flex items-center gap-4">
        {/* Mobile menu button could go here */}
        <h2 className="font-bold text-lg hidden sm:block text-slate-800 dark:text-white">
          {role === 'murid' ? 'Dashboard Murid' : role === 'guru' ? 'Dashboard Guru' : 'Dashboard Ibu Bapa'}
        </h2>
      </div>

      <div className="flex items-center gap-3 sm:gap-6">
        <div className="hidden sm:flex items-center gap-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
          <div className="flex items-center gap-1.5 text-amber-500">
            <Coins className="w-4 h-4" />
            <span>{progress.coins}</span>
          </div>
          <div className="flex items-center gap-1.5 text-blue-500">
            <Star className="w-4 h-4" />
            <span>Lvl {progress.level}</span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-500">
            <span className="text-xs uppercase tracking-wider">{progress.xp} XP</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={toggleLanguage}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors text-slate-600 dark:text-slate-300"
            title="Toggle Language"
            aria-label="Toggle Language"
          >
            <Globe className="w-5 h-5" />
            <span className="sr-only">{language === 'bm' ? 'BM' : 'EN'}</span>
          </button>
          
          <button 
            onClick={() => setTheme(theme === 'light' ? 'dark' : theme === 'dark' ? 'high-contrast' : 'light')}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors text-slate-600 dark:text-slate-300"
            title="Toggle Theme"
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? <Sun className="w-5 h-5" /> : theme === 'dark' ? <Moon className="w-5 h-5" /> : <Settings className="w-5 h-5" />}
          </button>

          <button 
            onClick={() => setTextSize(textSize === 'normal' ? 'large' : textSize === 'large' ? 'xlarge' : 'normal')}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors text-slate-600 dark:text-slate-300"
            title="Toggle Text Size"
            aria-label="Toggle Text Size"
          >
            <Type className="w-5 h-5" />
          </button>

          <Link to="/profile" className="ml-2 w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
            <User className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
