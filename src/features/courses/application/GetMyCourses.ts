import type { CourseRepository } from "@core/ports/CourseRepository";
import type { ProgressRepository } from "@core/ports/ProgressRepository";
import type { Course } from "@core/domain/entities/Course";
import type { Enrollment } from "@core/domain/entities/Enrollment";

export interface MyCourse {
  course: Course;
  enrollment: Enrollment;
}

export function makeGetMyCourses(
  courseRepo: CourseRepository,
  progressRepo: ProgressRepository,
) {
  return async (_userId: string): Promise<MyCourse[]> => {
    const [enrollments, courses] = await Promise.all([
      progressRepo.getEnrollmentsByUser(),
      courseRepo.getMyCourses(_userId),
    ]);

    console.log("[GetMyCourses] Enrollments:", enrollments);
    console.log(
      "[GetMyCourses] Courses IDs:",
      courses.map((c) => c.id),
    );

    const courseById = new Map(courses.map((c) => [c.id, c]));

    const items = enrollments
      .map((enrollment) => {
        const course = courseById.get(enrollment.courseId);
        if (!course) {
          console.warn(
            `[GetMyCourses] Curso ${enrollment.courseId} no encontrado en catálogo. IDs disponibles:`,
            [...courseById.keys()],
          );
        }
        return course ? { course, enrollment } : null;
      })
      .filter((x): x is MyCourse => x !== null);

    console.log("[GetMyCourses] Items finales:", items.length);
    return items;
  };
}
