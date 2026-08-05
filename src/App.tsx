import React, { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useStore } from './store/useStore';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import MobileBottomNav from './components/MobileBottomNav';
import { AnimatePresence, motion } from 'motion/react';
import AITutorChat from './components/AITutorChat';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Loader2 } from 'lucide-react';

// Lazy Loaded Routes
const Dashboard = lazy(() => import('./pages/Dashboard'));
const LearningPath = lazy(() => import('./pages/LearningPath'));
const TopicNotes = lazy(() => import('./pages/TopicNotes'));
const QuizEngine = lazy(() => import('./pages/QuizEngine'));
const Profile = lazy(() => import('./pages/Profile'));
const VirtualLab = lazy(() => import('./pages/VirtualLab'));
const ExamEngine = lazy(() => import('./pages/ExamEngine'));
const ParentDashboard = lazy(() => import('./pages/ParentDashboard'));
const HomeLearning = lazy(() => import('./pages/HomeLearning'));
const TeacherDashboard = lazy(() => import('./pages/TeacherDashboard'));
const Analytics = lazy(() => import('./pages/Analytics'));
const Students = lazy(() => import('./pages/Students'));
const Reports = lazy(() => import('./pages/Reports'));
const Classes = lazy(() => import('./pages/Classes'));
const ItemAnalysis = lazy(() => import('./pages/ItemAnalysis'));

const LoadingFallback = () => (
  <div className="flex items-center justify-center h-full w-full">
    <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
  </div>
);

function AnimatedRoutes() {
  const location = useLocation();
  const { reducedMotion } = useStore();

  const transitionProps = reducedMotion ? {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: 0.2 }
  } : {
    initial: { opacity: 0, y: 10, scale: 0.98 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -10, scale: 0.98 },
    transition: { type: 'spring' as const, stiffness: 300, damping: 30 }
  };

  const wrapRoute = (Component: any) => (
    <ErrorBoundary>
      <motion.div {...transitionProps} className="h-full">
        <Suspense fallback={<LoadingFallback />}>
          <Component />
        </Suspense>
      </motion.div>
    </ErrorBoundary>
  );

  return (
    <AnimatePresence mode="wait">
      {/* @ts-ignore */}
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        
        {/* Core Routes */}
        <Route path="/dashboard" element={wrapRoute(Dashboard)} />
        <Route path="/learn" element={wrapRoute(LearningPath)} />
        <Route path="/notes/:year/:topic" element={wrapRoute(TopicNotes)} />
        <Route path="/quiz/:year/:topic/:id?" element={wrapRoute(QuizEngine)} />
        <Route path="/profile" element={wrapRoute(Profile)} />
        <Route path="/virtual-lab" element={wrapRoute(VirtualLab)} />
        <Route path="/exam" element={wrapRoute(ExamEngine)} />
        <Route path="/parent-dashboard" element={wrapRoute(ParentDashboard)} />
        <Route path="/home-learning" element={wrapRoute(HomeLearning)} />
        
        {/* Teacher Routes */}
        <Route path="/classes" element={wrapRoute(Classes)} />
        <Route path="/item-analysis" element={wrapRoute(ItemAnalysis)} />
        <Route path="/teacher-dashboard" element={wrapRoute(TeacherDashboard)} />
        <Route path="/analytics" element={wrapRoute(Analytics)} />
        <Route path="/students" element={wrapRoute(Students)} />
        <Route path="/reports" element={wrapRoute(Reports)} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const { theme, textSize } = useStore();

  useEffect(() => {
    document.documentElement.className = '';
    document.documentElement.classList.add(theme);
    if (textSize === 'large') document.documentElement.classList.add('text-lg');
    if (textSize === 'xlarge') document.documentElement.classList.add('text-xl');
  }, [theme, textSize]);

  return (
    <BrowserRouter>
      <ErrorBoundary>
        <div className={`min-h-screen bg-slate-50 flex ${theme === 'dark' ? 'dark bg-slate-900 text-white' : ''} ${theme === 'high-contrast' ? 'contrast-200 grayscale contrast-more:contrast-150' : ''}`}>
          <Sidebar />
          <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
            <Navbar />
            <main className="flex-1 overflow-y-auto p-4 md:p-8">
              <AnimatedRoutes />
            </main>
            <AITutorChat />
            <MobileBottomNav />
          </div>
        </div>
      </ErrorBoundary>
    </BrowserRouter>
  );
}
