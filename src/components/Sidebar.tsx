import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BookOpen, User, Trophy, Search, BookMarked, Gamepad2, Medal, BarChart3, Users, FileText, Building2, BookOpenCheck, FlaskConical, ClipboardList, Home, LineChart, CalendarHeart } from 'lucide-react';
import { useStore } from '../store/useStore';
import { motion } from 'motion/react';

export default function Sidebar() {
  const { language, reducedMotion, role, setRole } = useStore();

  const studentLinks = [
    { to: '/dashboard', icon: LayoutDashboard, label: language === 'bm' ? 'Papan Pemuka' : 'Dashboard' },
    { to: '/learn', icon: BookOpen, label: language === 'bm' ? 'Laluan Belajar' : 'Learning Path' },
    { to: '/virtual-lab', icon: FlaskConical, label: language === 'bm' ? 'Makmal Maya' : 'Virtual Lab' },
    { to: '/exam', icon: ClipboardList, label: language === 'bm' ? 'Peperiksaan' : 'Exam Engine' },
    { to: '/search', icon: Search, label: language === 'bm' ? 'Carian Pintar' : 'Smart Search' },
    { to: '/bookmarks', icon: BookMarked, label: language === 'bm' ? 'Penanda Buku' : 'Bookmarks' },
    { to: '/leaderboard', icon: Trophy, label: language === 'bm' ? 'Papan Pendahulu' : 'Leaderboard' },
    { to: '/profile', icon: User, label: language === 'bm' ? 'Profil' : 'Profile' },
  ];

  const teacherLinks = [
    { to: '/classes', icon: Building2, label: language === 'bm' ? 'Pengurusan Kelas' : 'Class Management' },
    { to: '/teacher-dashboard', icon: LayoutDashboard, label: language === 'bm' ? 'Papan Pemuka Guru' : 'Teacher Dashboard' },
    { to: '/analytics', icon: BarChart3, label: language === 'bm' ? 'Analitik Kelas' : 'Class Analytics' },
    { to: '/item-analysis', icon: BookOpenCheck, label: language === 'bm' ? 'Analisis Item' : 'Item Analysis' },
    { to: '/students', icon: Users, label: language === 'bm' ? 'Profil Murid' : 'Students' },
    { to: '/reports', icon: FileText, label: language === 'bm' ? 'Laporan & PBD' : 'Reports & PBD' },
  ];

  
  const parentLinks = [
    { to: '/parent-dashboard', icon: LineChart, label: language === 'bm' ? 'Prestasi Anak' : 'Child Progress' },
    { to: '/home-learning', icon: CalendarHeart, label: language === 'bm' ? 'Pembelajaran di Rumah' : 'Home Learning' },
  ];

  const links = role === 'guru' ? teacherLinks : role === 'ibubapa' ? parentLinks : studentLinks;


  return (
    <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 hidden md:flex flex-col shrink-0 transition-colors">
      <div className="h-16 flex items-center px-6 border-b border-slate-200 dark:border-slate-800 shrink-0">
        <motion.div 
          whileHover={reducedMotion ? {} : { rotate: 5, scale: 1.05 }}
          className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 cursor-pointer"
        >
          <div className="bg-indigo-100 dark:bg-indigo-900/50 p-2 rounded-xl">
            <Gamepad2 className="w-6 h-6" />
          </div>
          <span className="font-black text-xl tracking-tight">KSSR Sains</span>
        </motion.div>
      </div>
      
      <div className="px-4 pt-4 shrink-0">
        
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl mb-4">
          <button 
             onClick={() => setRole('murid')}
             className={`flex-1 text-xs font-bold py-1.5 rounded-lg transition-colors ${role === 'murid' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
          >
            Murid
          </button>
          <button 
             onClick={() => setRole('guru')}
             className={`flex-1 text-xs font-bold py-1.5 rounded-lg transition-colors ${role === 'guru' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
          >
            Guru
          </button>
          <button 
             onClick={() => setRole('ibubapa')}
             className={`flex-1 text-xs font-bold py-1.5 rounded-lg transition-colors ${role === 'ibubapa' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
          >
            Ibu Bapa
          </button>
        </div>

      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-3 rounded-xl font-bold transition-all relative overflow-hidden group ${
                isActive 
                  ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300' 
                  : 'text-slate-500 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800/50 hover:text-slate-800 dark:hover:text-slate-200'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && !reducedMotion && (
                  <motion.div 
                    layoutId="sidebar-active" 
                    className="absolute left-0 w-1 h-8 bg-indigo-600 dark:bg-indigo-400 rounded-r-full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <link.icon className={`w-5 h-5 transition-transform ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                {link.label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {role === 'murid' && (
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 shrink-0">
          <motion.div 
            whileHover={reducedMotion ? {} : { y: -2 }}
            className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-4 text-white shadow-lg shadow-indigo-200 dark:shadow-none"
          >
            <div className="flex items-center gap-2 mb-2">
              <Medal className="w-5 h-5 text-yellow-300" />
              <h4 className="font-black text-sm">PRO Version</h4>
            </div>
            <p className="text-xs text-indigo-100 mb-3 opacity-90 font-medium leading-relaxed">
              Akses semua kandungan luar talian & kumpul lencana eksklusif.
            </p>
            <button className="w-full py-2 bg-white text-indigo-600 text-xs font-black rounded-xl hover:bg-indigo-50 transition-colors active:scale-95">
              Naik Taraf
            </button>
          </motion.div>
        </div>
      )}
    </aside>
  );
}
