export interface QuizResult {
  score: number;
  total: number;
  answers: Record<string, number>;
  completedAt: string;
}

export interface UserProgress {
  completedDays: number[];
  completedHomework: number[];
  homeworkChecklist: Record<number, boolean[]>;
  quizResults: Record<number, QuizResult>;
  readingProgress: Record<number, number>;
  streak: number;
  lastActiveDate: string | null;
  activeDates: string[];
}
