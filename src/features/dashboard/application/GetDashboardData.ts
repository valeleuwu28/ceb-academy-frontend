import type { CourseRepository } from "@core/ports/CourseRepository";
import type { ProgressRepository } from "@core/ports/ProgressRepository";
import type { Course } from "@core/domain/entities/Course";
import type { Enrollment } from "@core/domain/entities/Enrollment";

export interface DashboardCourse {
  course: Course;
  enrollment: Enrollment;
}

export interface DashboardData {
  inProgress: DashboardCourse[];
  completed: DashboardCourse[];
  continueCourse: DashboardCourse | null;
}

export function makeGetDashboardData(
  courseRepo: CourseRepository,
  progressRepo: ProgressRepository,
) {
  return async (_userId: string): Promise<DashboardData> => {
    const [enrollments, courses] = await Promise.all([
      progressRepo.getEnrollmentsByUser(),
      courseRepo.getMyCourses(_userId),
    ]);

    const courseById = new Map(courses.map((c) => [c.id, c]));
    const inProgress: DashboardCourse[] = enrollments
      .filter((e) => e.status === "IN_PROGRESS")
      .map((e) => {
        const course = courseById.get(e.courseId);
        return course ? { course, enrollment: e } : null;
      })
      .filter((x): x is DashboardCourse => x !== null)
      .sort((a, b) => {
        const da = a.enrollment.lastAccessAt ?? a.enrollment.startedAt;
        const db = b.enrollment.lastAccessAt ?? b.enrollment.startedAt;
        return new Date(db).getTime() - new Date(da).getTime();
      });

    const completed: DashboardCourse[] = enrollments
      .filter((e) => e.status === "COMPLETED")
      .map((e) => {
        const course = courseById.get(e.courseId);
        return course ? { course, enrollment: e } : null;
      })
      .filter((x): x is DashboardCourse => x !== null)
      .sort((a, b) => {
        const da = a.enrollment.completedAt ?? a.enrollment.startedAt;
        const db = b.enrollment.completedAt ?? b.enrollment.startedAt;
        return new Date(db).getTime() - new Date(da).getTime();
      });

    return {
      inProgress,
      completed,
      continueCourse: inProgress[0] ?? null,
    };
  };
}
