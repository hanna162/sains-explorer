import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useStore } from './store/useStore';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import LearningPath from './pages/LearningPath';
import QuizEngine from './pages/QuizEngine';
import Profile from './pages/Profile';

export default function App() {
  const { theme, textSize } = useStore();

  useEffect(() => {
    // Apply accessibility settings
    document.documentElement.className = '';
    document.documentElement.classList.add(theme);
    if (textSize === 'large') document.documentElement.classList.add('text-lg');
    if (textSize === 'xlarge') document.documentElement.classList.add('text-xl');
  }, [theme, textSize]);

  return (
    <BrowserRouter>
      <div className={`min-h-screen bg-slate-50 flex ${theme === 'dark' ? 'dark bg-slate-900 text-white' : ''} ${theme === 'high-contrast' ? 'contrast-200' : ''}`}>
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
          <Navbar />
          <main className="flex-1 overflow-y-auto p-4 md:p-8">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/learn" element={<LearningPath />} />
              <Route path="/quiz/:year/:topic/:id?" element={<QuizEngine />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}
