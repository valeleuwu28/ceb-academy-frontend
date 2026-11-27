import type { ProgressRepository } from "@core/ports/ProgressRepository";
import type { Enrollment } from "@core/domain/entities/Enrollment";

export interface EnrollInCourseInput {
  userId: string;
  courseId: string;
}

export function makeEnrollInCourse(progressRepo: ProgressRepository) {
  return async (input: EnrollInCourseInput): Promise<Enrollment> => {
    const existing = await progressRepo.getEnrollment(input.courseId);

    if (existing) {
      return existing;
    }

    return progressRepo.enrollInCourse(input.courseId);
  };
}
