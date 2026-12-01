import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { QuizResult, UserProgress } from '../types/progress';

const PROGRESS_STORAGE_KEY = 'nestjs_darsliklari_progress_v1';

const defaultProgress: UserProgress = {
  completedDays: [],
  completedHomework: [],
  homeworkChecklist: {},
  quizResults: {},
  readingProgress: {},
  streak: 0,
  lastActiveDate: null,
  activeDates: [],
};

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function calculateStreak(activeDates: string[]): number {
  if (activeDates.length === 0) return 0;
  const uniqueSorted = Array.from(new Set(activeDates)).sort().reverse();
  const today = getTodayDateString();
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = `${yesterdayDate.getFullYear()}-${String(yesterdayDate.getMonth() + 1).padStart(2, '0')}-${String(yesterdayDate.getDate()).padStart(2, '0')}`;

  if (uniqueSorted[0] !== today && uniqueSorted[0] !== yesterday) {
    return 0;
  }

  let streak = 1;
  for (let i = 0; i < uniqueSorted.length - 1; i++) {
    const current = new Date(uniqueSorted[i]);
    const next = new Date(uniqueSorted[i + 1]);
    const diffDays = Math.round((current.getTime() - next.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

interface ProgressContextValue {
  progress: UserProgress;
  toggleDayComplete: (dayNumber: number) => void;
  toggleHomeworkComplete: (dayNumber: number) => void;
  toggleChecklistItem: (dayNumber: number, index: number, totalItems: number) => void;
  saveQuizResult: (dayNumber: number, result: QuizResult) => void;
  resetQuizResult: (dayNumber: number) => void;
  updateReadingProgress: (dayNumber: number, percent: number) => void;
  resetAllProgress: () => void;
  currentRecommendedDay: number;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<UserProgress>;
        return {
          ...defaultProgress,
          ...parsed,
          streak: calculateStreak(parsed.activeDates ?? []),
        };
      }
    } catch {
      // ignore invalid JSON
    }
    return defaultProgress;
  });

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota errors
    }
  }, [progress]);

  const recordActivity = (prev: UserProgress): { activeDates: string[]; lastActiveDate: string; streak: number } => {
    const today = getTodayDateString();
    const activeDates = prev.activeDates.includes(today)
      ? prev.activeDates
      : [...prev.activeDates, today];
    return {
      activeDates,
      lastActiveDate: today,
      streak: calculateStreak(activeDates),
    };
  };

  const toggleDayComplete = useCallback((dayNumber: number) => {
    setProgress((prev) => {
      const exists = prev.completedDays.includes(dayNumber);
      const completedDays = exists
        ? prev.completedDays.filter((d) => d !== dayNumber)
        : [...prev.completedDays, dayNumber].sort((a, b) => a - b);
      const activity = recordActivity(prev);
      return {
        ...prev,
        completedDays,
        ...activity,
      };
    });
  }, []);

  const toggleHomeworkComplete = useCallback((dayNumber: number) => {
    setProgress((prev) => {
      const exists = prev.completedHomework.includes(dayNumber);
      const completedHomework = exists
        ? prev.completedHomework.filter((d) => d !== dayNumber)
        : [...prev.completedHomework, dayNumber].sort((a, b) => a - b);
      const activity = recordActivity(prev);
      return {
        ...prev,
        completedHomework,
        ...activity,
      };
    });
  }, []);

  const toggleChecklistItem = useCallback((dayNumber: number, index: number, totalItems: number) => {
    setProgress((prev) => {
      const current = prev.homeworkChecklist[dayNumber] ?? Array(totalItems).fill(false);
      const updated = [...current];
      while (updated.length < totalItems) updated.push(false);
      updated[index] = !updated[index];
      const activity = recordActivity(prev);
      return {
        ...prev,
        homeworkChecklist: {
          ...prev.homeworkChecklist,
          [dayNumber]: updated,
        },
        ...activity,
      };
    });
  }, []);

  const saveQuizResult = useCallback((dayNumber: number, result: QuizResult) => {
    setProgress((prev) => {
      const activity = recordActivity(prev);
      return {
        ...prev,
        quizResults: {
          ...prev.quizResults,
          [dayNumber]: result,
        },
        ...activity,
      };
    });
  }, []);

  const resetQuizResult = useCallback((dayNumber: number) => {
    setProgress((prev) => {
      const nextResults = { ...prev.quizResults };
      delete nextResults[dayNumber];
      return {
        ...prev,
        quizResults: nextResults,
      };
    });
  }, []);

  const updateReadingProgress = useCallback((dayNumber: number, percent: number) => {
    setProgress((prev) => {
      const currentMax = prev.readingProgress[dayNumber] ?? 0;
      const clamped = Math.min(100, Math.max(0, Math.round(percent)));
      if (clamped <= currentMax) return prev;
      return {
        ...prev,
        readingProgress: {
          ...prev.readingProgress,
          [dayNumber]: clamped,
        },
      };
    });
  }, []);

  const resetAllProgress = useCallback(() => {
    setProgress(defaultProgress);
  }, []);

  const currentRecommendedDay = (() => {
    for (let d = 1; d <= 30; d++) {
      if (!progress.completedDays.includes(d)) return d;
    }
    return 30;
  })();

  return (
    <ProgressContext.Provider
      value={{
        progress,
        toggleDayComplete,
        toggleHomeworkComplete,
        toggleChecklistItem,
        saveQuizResult,
        resetQuizResult,
        updateReadingProgress,
        resetAllProgress,
        currentRecommendedDay,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used within ProgressProvider');
  }
  return ctx;
}
