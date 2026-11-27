import type {
  QuizRepository,
  SubmitQuizInput,
} from "@core/ports/QuizRepository";

export function makeSubmitQuiz(quizRepo: QuizRepository) {
  return (input: SubmitQuizInput) => quizRepo.submitQuiz(input);
}
