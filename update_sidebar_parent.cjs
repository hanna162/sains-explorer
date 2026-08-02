const fs = require('fs');
let code = fs.readFileSync('src/components/Sidebar.tsx', 'utf8');

// Add parent role toggle
const toggleHtml = `
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl mb-4">
          <button 
             onClick={() => setRole('murid')}
             className={\`flex-1 text-xs font-bold py-1.5 rounded-lg transition-colors \${role === 'murid' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}\`}
          >
            Murid
          </button>
          <button 
             onClick={() => setRole('guru')}
             className={\`flex-1 text-xs font-bold py-1.5 rounded-lg transition-colors \${role === 'guru' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}\`}
          >
            Guru
          </button>
          <button 
             onClick={() => setRole('ibubapa')}
             className={\`flex-1 text-xs font-bold py-1.5 rounded-lg transition-colors \${role === 'ibubapa' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}\`}
          >
            Ibu Bapa
          </button>
        </div>
`;

code = code.replace(
  /<div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">.*?<\/div>/s,
  toggleHtml
);

// Add Home icon for parent links
code = code.replace(
  "import { LayoutDashboard, BookOpen, User, Trophy, Search, BookMarked, Gamepad2, Medal, BarChart3, Users, FileText, Building2, BookOpenCheck, FlaskConical, ClipboardList } from 'lucide-react';",
  "import { LayoutDashboard, BookOpen, User, Trophy, Search, BookMarked, Gamepad2, Medal, BarChart3, Users, FileText, Building2, BookOpenCheck, FlaskConical, ClipboardList, Home, LineChart, CalendarHeart } from 'lucide-react';"
);

// Define parentLinks
const parentLinksCode = `
  const parentLinks = [
    { to: '/parent-dashboard', icon: LineChart, label: language === 'bm' ? 'Prestasi Anak' : 'Child Progress' },
    { to: '/home-learning', icon: CalendarHeart, label: language === 'bm' ? 'Pembelajaran di Rumah' : 'Home Learning' },
  ];

  const links = role === 'guru' ? teacherLinks : role === 'ibubapa' ? parentLinks : studentLinks;
`;

code = code.replace(
  "const links = role === 'guru' ? teacherLinks : studentLinks;",
  parentLinksCode
);

fs.writeFileSync('src/components/Sidebar.tsx', code);
console.log("Updated Sidebar.tsx for Parent");
