export type QuestionType = "MULTIPLE_CHOICE" | "TRUE_FALSE" | "MULTIPLE_SELECT";

export interface QuestionOption {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
  points: number;
  options: QuestionOption[];
}

export interface Quiz {
  id: string;
  moduleId: string;
  title: string;
  description?: string;
  passingScore: number;
  maxAttempts: number | null;
  questions: Question[];
}

export interface QuizResult {
  attemptId: string;
  score: number;
  passed: boolean;
  correctAnswers: number;
  totalQuestions: number;
  details: Array<{
    questionId: string;
    selectedOptionId: string | null;
    isCorrect: boolean;
  }>;
}
