import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BookOpen, User, Trophy, Search, BookMarked, Gamepad2 } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function Sidebar() {
  const { language } = useStore();

  const links = [
    { to: '/dashboard', icon: LayoutDashboard, label: language === 'bm' ? 'Papan Pemuka' : 'Dashboard' },
    { to: '/learn', icon: BookOpen, label: language === 'bm' ? 'Laluan Belajar' : 'Learning Path' },
    { to: '/search', icon: Search, label: language === 'bm' ? 'Carian Pintar' : 'Smart Search' },
    { to: '/bookmarks', icon: BookMarked, label: language === 'bm' ? 'Penanda Buku' : 'Bookmarks' },
    { to: '/leaderboard', icon: Trophy, label: language === 'bm' ? 'Papan Pendahulu' : 'Leaderboard' },
    { to: '/profile', icon: User, label: language === 'bm' ? 'Profil' : 'Profile' },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 hidden md:flex flex-col shrink-0 transition-colors">
      <div className="h-16 flex items-center px-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
          <Gamepad2 className="w-8 h-8" />
          <span className="font-black text-xl tracking-tight">KSSR Sains</span>
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors ${
                isActive 
                  ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300' 
                  : 'text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200'
              }`
            }
          >
            <link.icon className="w-5 h-5" />
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-4 text-white">
          <h4 className="font-bold text-sm mb-1">PRO Version</h4>
          <p className="text-xs text-indigo-100 mb-3 opacity-80">Akses semua kandungan luar talian.</p>
          <button className="w-full py-1.5 bg-white text-indigo-600 text-xs font-bold rounded-lg hover:bg-indigo-50 transition-colors">
            Naik Taraf
          </button>
        </div>
      </div>
    </aside>
  );
}
