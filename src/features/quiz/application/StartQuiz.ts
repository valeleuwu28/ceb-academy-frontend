import type { QuizRepository } from "@core/ports/QuizRepository";

export function makeStartQuiz(quizRepo: QuizRepository) {
  return (moduleId: string) => quizRepo.getQuizByModule(moduleId);
}
