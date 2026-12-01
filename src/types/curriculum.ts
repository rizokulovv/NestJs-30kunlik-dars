export type WeekNumber = 1 | 2 | 3 | 4;

export interface TheorySection {
  id: string;
  title: string;
  content: string[];
  keyPoints?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface LineExplanation {
  lineRange: string;
  codeSnippet: string;
  explanation: string;
}

export interface CodeExample {
  id: string;
  title: string;
  filename?: string;
  language: string;
  code: string;
  isSimplified?: boolean;
  simplifiedNote?: string;
  lineExplanations: LineExplanation[];
}

export interface RealWorldExample {
  title: string;
  domain: string;
  description: string;
}

export interface CommonMistake {
  mistake: string;
  whyWrong: string;
  solution: string;
}

export interface PracticalExercise {
  id: string;
  title: string;
  description: string;
  steps: string[];
  hint?: string;
  solutionCode?: string;
}

export interface HomeworkAssignment {
  title: string;
  description: string;
  difficulty: 'Oson' | "O'rta" | 'Qiyin';
  requirements: string[];
  expectedResult: string;
  checklist: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  category?: string;
}

export interface DayLesson {
  dayNumber: number;
  week: WeekNumber;
  title: string;
  subtitle: string;
  isReviewDay?: boolean;
  isFinalProjectDay?: boolean;
  isFinalAssessmentDay?: boolean;
  learningObjectives: string[];
  estimatedTime: string;
  requiredKnowledge: string[];
  theorySections: TheorySection[];
  codeExamples: CodeExample[];
  realWorldExamples: RealWorldExample[];
  commonMistakes: CommonMistake[];
  practicalExercises: PracticalExercise[];
  homework: HomeworkAssignment;
  quiz: QuizQuestion[];
  summary: string[];
}

export interface WeekMeta {
  week: WeekNumber;
  title: string;
  subtitle: string;
  description: string;
  days: number[];
}
