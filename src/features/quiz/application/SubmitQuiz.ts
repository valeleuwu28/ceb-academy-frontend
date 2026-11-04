import type { QuizRepository } from "@core/ports/QuizRepository";
import type { QuizAttempt } from "@core/domain/entities/QuizAttempt";
import { quizAnswerKey } from "@mocks/quizzes.mock";
import { evaluateScore } from "./EvaluateScore";

export interface SubmitQuizInput {
  quizId: string;
  userId: string;
  answers: Array<{ questionId: string; selectedOptionId: string | null }>;
}

export function makeSubmitQuiz(quizRepo: QuizRepository) {
  return async (input: SubmitQuizInput): Promise<QuizAttempt> => {
    const correct = input.answers.filter(
      (a) => a.selectedOptionId === quizAnswerKey[a.questionId],
    ).length;

    const { score, passed } = evaluateScore({
      correctAnswers: correct,
      totalQuestions: input.answers.length,
    });

    const attempt = await quizRepo.submitAttempt({
      quizId: input.quizId,
      userId: input.userId,
      answers: input.answers,
      score,
      passed,
    });

    return attempt;
  };
}
