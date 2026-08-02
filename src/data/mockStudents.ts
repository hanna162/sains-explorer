import { UserProgress } from '../types';

export interface Student {
  id: string;
  name: string;
  year: number;
  className: string;
  avatar: string;
  progress: UserProgress;
}

export const mockStudents: Student[] = [
  {
    id: 'st-001',
    name: 'Ahmad Faiz',
    year: 4,
    className: '4 Bestari',
    avatar: '👨‍🎓',
    progress: {
      xp: 1250,
      coins: 300,
      level: 12,
      completedActivities: ['id-1', 'id-2', 'id-3'],
      completedTopics: ['Proses Hidup Manusia'],
      timeSpentMinutes: 120,
      dailyStreak: 5,
      lastLogin: new Date().toISOString(),
      achievements: ['First Blood', 'Fast Learner'],
      topicStats: {
        'Proses Hidup Manusia': { correct: 20, wrong: 5, totalAttempts: 25 },
        'Haiwan': { correct: 10, wrong: 12, totalAttempts: 22 }
      }
    }
  },
  {
    id: 'st-002',
    name: 'Nurul Aminah',
    year: 4,
    className: '4 Bestari',
    avatar: '👩‍🎓',
    progress: {
      xp: 850,
      coins: 150,
      level: 8,
      completedActivities: ['id-1'],
      completedTopics: [],
      timeSpentMinutes: 65,
      dailyStreak: 2,
      lastLogin: new Date(Date.now() - 86400000 * 2).toISOString(),
      achievements: ['First Blood'],
      topicStats: {
        'Proses Hidup Manusia': { correct: 15, wrong: 10, totalAttempts: 25 },
        'Bumi dan Angkasa': { correct: 2, wrong: 8, totalAttempts: 10 }
      }
    }
  },
  {
    id: 'st-003',
    name: 'Tan Wei Han',
    year: 4,
    className: '4 Bestari',
    avatar: '👦🏻',
    progress: {
      xp: 2100,
      coins: 500,
      level: 21,
      completedActivities: ['id-1', 'id-2', 'id-3', 'id-4', 'id-5'],
      completedTopics: ['Proses Hidup Manusia', 'Haiwan'],
      timeSpentMinutes: 340,
      dailyStreak: 12,
      lastLogin: new Date().toISOString(),
      achievements: ['First Blood', 'Fast Learner', 'Master Scientist'],
      topicStats: {
        'Proses Hidup Manusia': { correct: 30, wrong: 2, totalAttempts: 32 },
        'Haiwan': { correct: 25, wrong: 4, totalAttempts: 29 },
        'Sifat Cahaya': { correct: 18, wrong: 5, totalAttempts: 23 }
      }
    }
  },
  {
    id: 'st-004',
    name: 'Siti Nurhaliza',
    year: 5,
    className: '5 Gemilang',
    avatar: '🧕',
    progress: {
      xp: 420,
      coins: 50,
      level: 4,
      completedActivities: [],
      completedTopics: [],
      timeSpentMinutes: 30,
      dailyStreak: 1,
      lastLogin: new Date().toISOString(),
      achievements: [],
      topicStats: {
        'Elektrik': { correct: 5, wrong: 15, totalAttempts: 20 }
      }
    }
  },
  {
    id: 'st-005',
    name: 'Pravin Kumar',
    year: 5,
    className: '5 Gemilang',
    avatar: '🧑🏽',
    progress: {
      xp: 1550,
      coins: 320,
      level: 15,
      completedActivities: ['id-10', 'id-11'],
      completedTopics: ['Elektrik'],
      timeSpentMinutes: 180,
      dailyStreak: 7,
      lastLogin: new Date(Date.now() - 86400000).toISOString(),
      achievements: ['First Blood', 'Electrician'],
      topicStats: {
        'Elektrik': { correct: 25, wrong: 5, totalAttempts: 30 },
        'Haba': { correct: 12, wrong: 8, totalAttempts: 20 }
      }
    }
  }
];

// Helper functions for Analytics
export function getClassStats(students: Student[] = mockStudents) {
  const activeStudents = students.filter(s => {
    const lastLogin = new Date(s.progress.lastLogin).getTime();
    const now = new Date().getTime();
    return (now - lastLogin) / (1000 * 3600 * 24) <= 7; // active in last 7 days
  });

  const totalXP = students.reduce((sum, s) => sum + s.progress.xp, 0);
  const totalTime = students.reduce((sum, s) => sum + s.progress.timeSpentMinutes, 0);
  
  let totalCorrect = 0;
  let totalWrong = 0;
  const topicPerformance: Record<string, { correct: number, wrong: number, attempts: number }> = {};

  students.forEach(s => {
    Object.entries(s.progress.topicStats || {}).forEach(([topic, stat]) => {
      totalCorrect += stat.correct;
      totalWrong += stat.wrong;
      
      if (!topicPerformance[topic]) {
        topicPerformance[topic] = { correct: 0, wrong: 0, attempts: 0 };
      }
      topicPerformance[topic].correct += stat.correct;
      topicPerformance[topic].wrong += stat.wrong;
      topicPerformance[topic].attempts += stat.totalAttempts;
    });
  });

  const averageScore = totalCorrect / (totalCorrect + totalWrong || 1);

  // Find strongest and weakest topics
  const topicsArray = Object.entries(topicPerformance).map(([name, stat]) => ({
    name,
    accuracy: stat.correct / (stat.attempts || 1),
    attempts: stat.attempts
  }));

  topicsArray.sort((a, b) => b.accuracy - a.accuracy);
  
  const strongestTopics = topicsArray.filter(t => t.attempts > 10).slice(0, 3);
  const weakestTopics = [...topicsArray].sort((a, b) => a.accuracy - b.accuracy).filter(t => t.attempts > 10).slice(0, 3);
  const mostActiveTopics = [...topicsArray].sort((a, b) => b.attempts - a.attempts).slice(0, 3);

  return {
    totalStudents: students.length,
    activeStudents: activeStudents.length,
    totalXP,
    totalTime,
    averageScore: averageScore * 100,
    strongestTopics,
    weakestTopics,
    mostActiveTopics
  };
}

export function generatePBDRecommendation(progress: UserProgress): string {
  const { level, topicStats } = progress;
  let totalCorrect = 0;
  let totalAttempts = 0;

  Object.values(topicStats || {}).forEach(stat => {
    totalCorrect += stat.correct;
    totalAttempts += stat.totalAttempts;
  });

  const accuracy = totalAttempts > 0 ? (totalCorrect / totalAttempts) : 0;

  if (accuracy >= 0.9 && level >= 15) return 'TP6';
  if (accuracy >= 0.8 && level >= 10) return 'TP5';
  if (accuracy >= 0.7 && level >= 5) return 'TP4';
  if (accuracy >= 0.5) return 'TP3';
  if (accuracy >= 0.3) return 'TP2';
  return 'TP1';
}

