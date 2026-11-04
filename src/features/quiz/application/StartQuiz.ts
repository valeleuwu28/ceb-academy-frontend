import type { QuizRepository } from "@core/ports/QuizRepository";
import type { Quiz } from "@core/domain/entities/Quiz";
import { NotFoundError } from "@core/domain/errors/NotFoundError";

export function makeStartQuiz(quizRepo: QuizRepository) {
  return async (quizId: string): Promise<Quiz> => {
    const quiz = await quizRepo.getQuizById(quizId);
    if (!quiz) {
      throw new NotFoundError("Cuestionario no encontrado");
    }
    return quiz;
  };
}
