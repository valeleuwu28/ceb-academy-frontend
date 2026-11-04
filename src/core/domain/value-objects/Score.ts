import { QUIZ_PASSING_SCORE } from "@shared/constants/quiz";

export class Score {
  private constructor(public readonly value: number) {}

  static fromPercentage(value: number): Score {
    if (value < 0 || value > 100) {
      throw new Error("Score must be between 0 and 100");
    }
    return new Score(value);
  }

  isPassing(): boolean {
    return this.value >= QUIZ_PASSING_SCORE;
  }
}
