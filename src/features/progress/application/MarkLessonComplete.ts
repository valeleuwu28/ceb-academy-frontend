import type { ProgressRepository } from "@core/ports/ProgressRepository";

export interface MarkLessonCompleteInput {
  lessonId: string;
}

export function makeMarkLessonComplete(progressRepo: ProgressRepository) {
  return async ({ lessonId }: MarkLessonCompleteInput): Promise<void> => {
    await progressRepo.markLessonComplete(lessonId);
  };
}
