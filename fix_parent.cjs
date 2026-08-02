const fs = require('fs');

let code1 = fs.readFileSync('src/pages/ParentDashboard.tsx', 'utf8');
code1 = code1.replace("import { motion } from 'motion/react';\n", "");
code1 = code1.replace("User, Award, Zap, Clock, CalendarDays, BarChart3, TrendingUp, \n  TrendingDown, Download, FileText, BrainCircuit, Target, Lightbulb, \n  BookOpenCheck, FlaskConical, CircleAlert", "Award, Zap, Clock, CalendarDays, BarChart3, TrendingUp, TrendingDown, Download, FileText, Target, Lightbulb, BookOpenCheck, FlaskConical, CircleAlert");
fs.writeFileSync('src/pages/ParentDashboard.tsx', code1);

let code2 = fs.readFileSync('src/pages/HomeLearning.tsx', 'utf8');
code2 = code2.replace("import { motion, AnimatePresence } from 'motion/react';\n", "");
code2 = code2.replace("CalendarDays, CheckSquare, Target, Gift, Bell, \n  BellRing, BellOff, ChevronRight, CheckCircle2, Play", "CalendarDays, CheckSquare, Target, Gift, Bell, ChevronRight, CheckCircle2");
fs.writeFileSync('src/pages/HomeLearning.tsx', code2);

console.log("Fixed unused imports");
