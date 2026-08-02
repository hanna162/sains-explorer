export interface LearningObject {
  id: string;
  year: number;
  theme: string;
  topic: string;
  subtopic: string;
  standardKandungan: string;
  standardPembelajaran: string;
  objective: string;
  difficulty: string;
  bloom: string;
  pbd: string;
  kbat: boolean;
  question_bm: string;
  question_en: string;
  options_bm: string[];
  options_en: string[];
  correctAnswer: number;
  explanation_bm: string;
  explanation_en: string;
  hint_bm: string;
  hint_en: string;
  svgReference?: string;
  tags: string[];
}

export type Role = 'murid' | 'guru' | 'ibubapa';

export interface TopicStat {
  correct: number;
  wrong: number;
  totalAttempts: number;
}

export interface UserProgress {
  xp: number;
  coins: number;
  level: number;
  completedActivities: string[]; // array of LearningObject IDs
  completedTopics: string[]; // array of topic names
  timeSpentMinutes: number;
  dailyStreak: number;
  lastLogin: string;
  achievements: string[];
  topicStats: Record<string, TopicStat>;
}

export interface AppState {
  role: Role;
  setRole: (role: Role) => void;
  progress: UserProgress;
  addXP: (amount: number) => void;
  addCoins: (amount: number) => void;
  completeActivity: (id: string, topic: string) => void;
  recordAttempt: (topic: string, isCorrect: boolean) => void;
  language: 'bm' | 'en';
  toggleLanguage: () => void;
  theme: 'light' | 'dark' | 'high-contrast';
  setTheme: (theme: 'light' | 'dark' | 'high-contrast') => void;
  textSize: 'normal' | 'large' | 'xlarge';
  setTextSize: (size: 'normal' | 'large' | 'xlarge') => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  reducedMotion: boolean;
  toggleReducedMotion: () => void;
}
