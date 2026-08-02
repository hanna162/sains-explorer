const fs = require('fs');
let code = fs.readFileSync('src/components/Sidebar.tsx', 'utf8');

code = code.replace(
  "import { LayoutDashboard, BookOpen, User, Trophy, Search, BookMarked, Gamepad2, Medal, BarChart3, Users, FileText, Building2, BookOpenCheck } from 'lucide-react';",
  "import { LayoutDashboard, BookOpen, User, Trophy, Search, BookMarked, Gamepad2, Medal, BarChart3, Users, FileText, Building2, BookOpenCheck, FlaskConical } from 'lucide-react';"
);

code = code.replace(
  "    { to: '/learn', icon: BookOpen, label: language === 'bm' ? 'Laluan Belajar' : 'Learning Path' },",
  "    { to: '/learn', icon: BookOpen, label: language === 'bm' ? 'Laluan Belajar' : 'Learning Path' },\n    { to: '/virtual-lab', icon: FlaskConical, label: language === 'bm' ? 'Makmal Maya' : 'Virtual Lab' },"
);

fs.writeFileSync('src/components/Sidebar.tsx', code);
console.log("Updated Sidebar.tsx");
