import type { ProgressRepository } from "@core/ports/ProgressRepository";
import type { Enrollment } from "@core/domain/entities/Enrollment";

export interface EnrollInCourseInput {
  userId: string;
  courseId: string;
}

export function makeEnrollInCourse(progressRepo: ProgressRepository) {
  return async (input: EnrollInCourseInput): Promise<Enrollment> => {
    const existing = await progressRepo.getEnrollment(
      input.userId,
      input.courseId,
    );

    if (existing) {
      return existing;
    }

    // En Fase 1 no persistimos. En Fase 3 vendrá del backend.
    const enrollment: Enrollment = {
      id: `enr-${Date.now()}`,
      userId: input.userId,
      courseId: input.courseId,
      status: "IN_PROGRESS",
      progressPct: 0,
      startedAt: new Date().toISOString(),
    };

    return enrollment;
  };
}
