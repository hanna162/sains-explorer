import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AppState, Role, UserProgress } from '../types';

const defaultProgress: UserProgress = {
  xp: 0,
  coins: 0,
  level: 1,
  completedActivities: [],
  completedTopics: [],
  timeSpentMinutes: 0,
  dailyStreak: 1,
  lastLogin: new Date().toISOString(),
  achievements: [],
  topicStats: {},
};

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      role: 'murid',
      setRole: (role) => set({ role }),
      
      progress: defaultProgress,
      
      addXP: (amount) => set((state) => {
        const newXp = state.progress.xp + amount;
        const newLevel = Math.floor(newXp / 100) + 1; // Faster leveling for demo
        
        // Simple achievement logic
        const newAchievements = new Set(state.progress.achievements);
        if (newLevel >= 5) newAchievements.add('high_level');
        if (state.progress.completedActivities.length >= 10) newAchievements.add('active_learner');

        return {
          progress: {
            ...state.progress,
            xp: newXp,
            level: newLevel,
            achievements: Array.from(newAchievements)
          }
        };
      }),
      
      addCoins: (amount) => set((state) => ({
        progress: {
          ...state.progress,
          coins: state.progress.coins + amount
        }
      })),
      
      completeActivity: (id, topic) => set((state) => {
        const activities = new Set(state.progress.completedActivities);
        activities.add(id);
        const topics = new Set(state.progress.completedTopics);
        topics.add(topic);
        
        const newAchievements = new Set(state.progress.achievements);
        if (activities.size >= 10) newAchievements.add('active_learner');

        return {
          progress: {
            ...state.progress,
            completedActivities: Array.from(activities),
            completedTopics: Array.from(topics),
            achievements: Array.from(newAchievements)
          }
        };
      }),

      recordAttempt: (topic, isCorrect) => set((state) => {
        const topicStats = state.progress.topicStats || {};
        const currentStat = topicStats[topic] || { correct: 0, wrong: 0, totalAttempts: 0 };
        return {
          progress: {
            ...state.progress,
            topicStats: {
              ...topicStats,
              [topic]: {
                correct: currentStat.correct + (isCorrect ? 1 : 0),
                wrong: currentStat.wrong + (isCorrect ? 0 : 1),
                totalAttempts: currentStat.totalAttempts + 1
              }
            }
          }
        };
      }),
      
      language: 'bm',
      toggleLanguage: () => set((state) => ({ language: state.language === 'bm' ? 'en' : 'bm' })),
      
      theme: 'light',
      setTheme: (theme) => set({ theme }),
      
      textSize: 'normal',
      setTextSize: (textSize) => set({ textSize }),

      soundEnabled: true,
      toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),

      reducedMotion: false,
      toggleReducedMotion: () => set((state) => ({ reducedMotion: !state.reducedMotion })),
    }),
    {
      name: 'science-app-storage',
    }
  )
);
