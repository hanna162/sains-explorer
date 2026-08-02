import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BookOpen, User, Search, LineChart, Building2, FlaskConical, Home } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function MobileBottomNav() {
  const { role, language } = useStore();

  const studentLinks = [
    { to: '/dashboard', icon: LayoutDashboard, label: language === 'bm' ? 'Utama' : 'Home' },
    { to: '/learn', icon: BookOpen, label: language === 'bm' ? 'Belajar' : 'Learn' },
    { to: '/virtual-lab', icon: FlaskConical, label: language === 'bm' ? 'Makmal' : 'Lab' },
    { to: '/profile', icon: User, label: 'Profil' },
  ];

  const teacherLinks = [
    { to: '/teacher-dashboard', icon: LayoutDashboard, label: 'Utama' },
    { to: '/classes', icon: Building2, label: 'Kelas' },
    { to: '/students', icon: User, label: 'Murid' },
    { to: '/reports', icon: LineChart, label: 'Laporan' },
  ];

  const parentLinks = [
    { to: '/parent-dashboard', icon: LineChart, label: 'Prestasi' },
    { to: '/home-learning', icon: Home, label: 'Di Rumah' },
    { to: '/profile', icon: User, label: 'Profil' },
  ];

  const links = role === 'guru' ? teacherLinks : role === 'ibubapa' ? parentLinks : studentLinks;

  return (
    <div className="md:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-around p-2 pb-safe shrink-0 relative z-20">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center w-16 h-12 rounded-xl transition-colors ${
              isActive 
                ? 'text-indigo-600 dark:text-indigo-400' 
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <link.icon className={`w-6 h-6 mb-1 ${isActive ? 'fill-indigo-100 dark:fill-indigo-900/30' : ''}`} />
              <span className="text-[10px] font-bold truncate w-full text-center">{link.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </div>
  );
}
