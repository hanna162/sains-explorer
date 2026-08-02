const fs = require('fs');
let code = fs.readFileSync('src/components/Sidebar.tsx', 'utf8');

code = code.replace(
  "import { LayoutDashboard, BookOpen, User, Trophy, Search, BookMarked, Gamepad2, Medal, BarChart3, Users, FileText, Building2, BookOpenCheck, FlaskConical } from 'lucide-react';",
  "import { LayoutDashboard, BookOpen, User, Trophy, Search, BookMarked, Gamepad2, Medal, BarChart3, Users, FileText, Building2, BookOpenCheck, FlaskConical, ClipboardList } from 'lucide-react';"
);

code = code.replace(
  "    { to: '/virtual-lab', icon: FlaskConical, label: language === 'bm' ? 'Makmal Maya' : 'Virtual Lab' },",
  "    { to: '/virtual-lab', icon: FlaskConical, label: language === 'bm' ? 'Makmal Maya' : 'Virtual Lab' },\n    { to: '/exam', icon: ClipboardList, label: language === 'bm' ? 'Peperiksaan' : 'Exam Engine' },"
);

fs.writeFileSync('src/components/Sidebar.tsx', code);
console.log("Updated Sidebar.tsx");
