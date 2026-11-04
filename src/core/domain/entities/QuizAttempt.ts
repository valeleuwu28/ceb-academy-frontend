export interface QuizAnswer {
  questionId: string;
  selectedOptionId: string | null;
  isCorrect: boolean;
  pointsAwarded: number;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  userId: string;
  score: number; // 0..100
  passed: boolean;
  startedAt: string;
  completedAt?: string;
  answers: QuizAnswer[];
}
