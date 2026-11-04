export class Progress {
  private constructor(public readonly percentage: number) {}

  static fromPercentage(value: number): Progress {
    if (value < 0 || value > 100) {
      throw new Error("Progress must be between 0 and 100");
    }
    return new Progress(value);
  }

  isComplete(): boolean {
    return this.percentage >= 100;
  }
}
