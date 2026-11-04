import type {
  CourseDetail,
  CourseRepository,
} from "@core/ports/CourseRepository";
import type { Course } from "@core/domain/entities/Course";
import { coursesMock } from "@mocks/courses.mock";
import { modulesMock } from "@mocks/modules.mock";
import { lessonsMock } from "@mocks/lessons.mock";
import { quizzesMock } from "@mocks/quizzes.mock";
import { delay } from "@shared/utils/delay";

function hydrateCourse(course: Course): CourseDetail {
  const courseModules = modulesMock
    .filter((m) => m.courseId === course.id)
    .sort((a, b) => a.order - b.order)
    .map((mod) => {
      const quiz = quizzesMock.find((q) => q.moduleId === mod.id) ?? null;
      return {
        ...mod,
        lessons: lessonsMock
          .filter((l) => l.moduleId === mod.id)
          .sort((a, b) => a.order - b.order),
        quiz,
      };
    });

  return { ...course, modules: courseModules };
}

export class MockCourseRepository implements CourseRepository {
  async getAvailableCourses(): Promise<Course[]> {
    await delay(500);
    return coursesMock
      .filter((c) => c.status === "PUBLISHED")
      .map(hydrateCourse);
  }

  async getCourseById(id: string): Promise<CourseDetail | null> {
    await delay(400);
    const found = coursesMock.find((c) => c.id === id || c.slug === id);
    return found ? { ...hydrateCourse(found) } : null;
  }

  async getMyCourses(): Promise<Course[]> {
    await delay(400);
    return coursesMock.map(hydrateCourse);
  }
}

export const mockCourseRepository = new MockCourseRepository();
