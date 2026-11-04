import { Score } from "@core/domain/value-objects/Score";
import { QUIZ_PASSING_SCORE } from "@shared/constants/quiz";

export interface EvaluateScoreInput {
  correctAnswers: number;
  totalQuestions: number;
}

export interface EvaluateScoreOutput {
  score: number; // 0..100
  passed: boolean;
}

/**
 * Regla de negocio: aprobar con ≥ 60%.
 * Usamos `>=` porque el requisito es "60% o superior".
 */
export function evaluateScore({
  correctAnswers,
  totalQuestions,
}: EvaluateScoreInput): EvaluateScoreOutput {
  if (totalQuestions <= 0) {
    return { score: 0, passed: false };
  }

  const rawScore = (correctAnswers / totalQuestions) * 100;
  const score = Math.round(rawScore);

  const valueObject = Score.fromPercentage(score);

  return {
    score: valueObject.value,
    passed: valueObject.value >= QUIZ_PASSING_SCORE,
  };
}
