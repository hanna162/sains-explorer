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
