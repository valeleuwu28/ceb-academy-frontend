import type {
  QuizRepository,
  SubmitQuizInput,
} from "@core/ports/QuizRepository";
import type { Quiz, QuizResult } from "@core/domain/entities/Quiz";
import { quizzesMock, quizAnswerKey } from "@mocks/quizzes.mock";
import { delay } from "@shared/utils/delay";

export class MockQuizRepository implements QuizRepository {
  async getQuizByModule(moduleId: string): Promise<Quiz> {
    await delay(400);
    const found = quizzesMock.find((q) => q.moduleId === moduleId);
    if (!found) throw new Error("Quiz no encontrado");
    // Tomamos 10 aleatorias
    const shuffled = [...found.questions].sort(() => Math.random() - 0.5);
    return { ...found, questions: shuffled.slice(0, 10) };
  }

  async submitQuiz(input: SubmitQuizInput): Promise<QuizResult> {
    await delay(500);
    const details = input.answers.map((a) => ({
      questionId: a.questionId,
      selectedOptionId: a.selectedOptionId,
      isCorrect: quizAnswerKey[a.questionId] === a.selectedOptionId,
    }));
    const correct = details.filter((d) => d.isCorrect).length;
    const total = details.length;
    const score = total > 0 ? Math.round((correct / total) * 100) : 0;
    return {
      attemptId: `att-${Date.now()}`,
      score,
      passed: score >= 60,
      correctAnswers: correct,
      totalQuestions: total,
      details,
    };
  }
}

export const mockQuizRepository = new MockQuizRepository();
