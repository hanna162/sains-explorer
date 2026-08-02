import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserProgress } from '../types';
import { mockStudents as initialMockStudents } from '../data/mockStudents';

export interface ClassData {
  id: string;
  name: string;
  year: number;
  isArchived: boolean;
}

export interface StudentData {
  id: string;
  name: string;
  year: number;
  classId: string;
  className: string; // denormalized for ease
  avatar: string;
  progress: UserProgress;
}

export interface TeacherState {
  classes: ClassData[];
  students: StudentData[];
  addClass: (cls: Omit<ClassData, 'id' | 'isArchived'>) => void;
  updateClass: (id: string, data: Partial<ClassData>) => void;
  deleteClass: (id: string) => void;
  archiveClass: (id: string) => void;
  addStudent: (student: Omit<StudentData, 'id' | 'progress'>) => void;
  updateStudent: (id: string, data: Partial<StudentData>) => void;
  deleteStudent: (id: string) => void;
  moveStudent: (studentId: string, newClassId: string, newClassName: string) => void;
}

const initialClasses: ClassData[] = [
  { id: 'c1', name: '4 Bestari', year: 4, isArchived: false },
  { id: 'c2', name: '5 Gemilang', year: 5, isArchived: false },
];

export const useTeacherStore = create<TeacherState>()(
  persist(
    (set) => ({
      classes: initialClasses,
      students: initialMockStudents.map(s => ({
        ...s,
        classId: s.className === '4 Bestari' ? 'c1' : 'c2'
      })),
      addClass: (cls) => set((state) => ({
        classes: [...state.classes, { ...cls, id: `c_${Date.now()}`, isArchived: false }]
      })),
      updateClass: (id, data) => set((state) => {
        const updatedClasses = state.classes.map(c => c.id === id ? { ...c, ...data } : c);
        // If name changed, update students className
        let updatedStudents = state.students;
        if (data.name) {
           updatedStudents = state.students.map(s => s.classId === id ? { ...s, className: data.name as string } : s);
        }
        return { classes: updatedClasses, students: updatedStudents };
      }),
      deleteClass: (id) => set((state) => ({
        classes: state.classes.filter(c => c.id !== id),
        students: state.students.filter(s => s.classId !== id) // Cascade delete or maybe we should just not allow delete if not empty
      })),
      archiveClass: (id) => set((state) => ({
        classes: state.classes.map(c => c.id === id ? { ...c, isArchived: true } : c)
      })),
      addStudent: (student) => set((state) => ({
        students: [...state.students, {
          ...student,
          id: `s_${Date.now()}`,
          progress: {
            xp: 0, coins: 0, level: 1, completedActivities: [], completedTopics: [],
            timeSpentMinutes: 0, dailyStreak: 0, lastLogin: new Date().toISOString(),
            achievements: [], topicStats: {}
          }
        }]
      })),
      updateStudent: (id, data) => set((state) => ({
        students: state.students.map(s => s.id === id ? { ...s, ...data } : s)
      })),
      deleteStudent: (id) => set((state) => ({
        students: state.students.filter(s => s.id !== id)
      })),
      moveStudent: (studentId, newClassId, newClassName) => set((state) => ({
        students: state.students.map(s => s.id === studentId ? { ...s, classId: newClassId, className: newClassName } : s)
      }))
    }),
    {
      name: 'science-teacher-storage',
    }
  )
);
