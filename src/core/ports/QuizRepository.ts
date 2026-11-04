import type { Quiz, QuizResult } from "@core/domain/entities/Quiz";

export interface SubmitQuizInput {
  moduleId: string;
  answers: Array<{
    questionId: string;
    selectedOptionId: string | null;
  }>;
}

export interface QuizRepository {
  getQuizByModule(moduleId: string): Promise<Quiz>;
  submitQuiz(input: SubmitQuizInput): Promise<QuizResult>;
}
