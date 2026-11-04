import type {
  CourseRepository,
  CourseDetail,
} from "@core/ports/CourseRepository";
import type { Course } from "@core/domain/entities/Course";
import type { Module } from "@core/domain/entities/Module";
import type { Lesson } from "@core/domain/entities/Lesson";
import type { Quiz } from "@core/domain/entities/Quiz";
import { apiClient } from "@shared/api/ApiClient";

interface ApiCourse {
  id: number;
  title: string;
  slug: string;
  description: string | null;
  shortDescription: string | null;
  imageUrl: string | null;
  status: string;
  totalModules: number;
  sectionId: number | null; // ✅ Corregido (viene como número de PG)
  sectionName: string | null; // ✅ Corregido (puede venir null)
}

interface ApiLesson {
  id: number;
  moduleId: number;
  title: string;
  description: string | null;
  orderNumber: number;
  estimatedMinutes: number | null;
}

interface ApiQuiz {
  id: number;
  moduleId: number;
  title: string;
  passingScore: number;
  questionCount: number;
}

interface ApiModule {
  id: number;
  courseId: number;
  title: string;
  description: string | null;
  orderNumber: number;
  passingScore: number;
  lessons: ApiLesson[];
  quiz: ApiQuiz | null;
}

interface ApiCourseDetail extends ApiCourse {
  modules: ApiModule[];
}

function mapCourse(api: ApiCourse): Course {
  return {
    id: String(api.id),
    title: api.title,
    slug: api.slug,
    description: api.description ?? "",
    shortDescription: api.shortDescription ?? "",
    imageUrl: api.imageUrl ?? "",
    status: api.status as Course["status"],
    totalModules: api.totalModules,
    sectionId: api.sectionId ? String(api.sectionId) : undefined, // Convertimos a String para el front
    sectionName: api.sectionName ?? undefined,
    modules: undefined,
  };
}

function mapLesson(api: ApiLesson): Lesson {
  return {
    id: String(api.id),
    moduleId: String(api.moduleId),
    title: api.title,
    description: api.description ?? undefined,
    order: api.orderNumber,
    estimatedMinutes: api.estimatedMinutes ?? undefined,
    contents: [], // Se cargan en otro endpoint
  };
}

function mapQuiz(api: ApiQuiz): Quiz {
  return {
    id: String(api.id),
    moduleId: String(api.moduleId),
    title: api.title,
    passingScore: api.passingScore,
    maxAttempts: null,
    questions: [], // Se cargan al iniciar el quiz
  };
}

function mapModule(api: ApiModule): Module {
  return {
    id: String(api.id),
    courseId: String(api.courseId),
    title: api.title,
    description: api.description ?? undefined,
    order: api.orderNumber,
    passingScore: api.passingScore,
    lessons: api.lessons.map(mapLesson),
    quiz: api.quiz ? mapQuiz(api.quiz) : null,
  };
}

export class ApiCourseRepository implements CourseRepository {
  async getAvailableCourses(): Promise<Course[]> {
    const res = await apiClient.get<{ courses: ApiCourse[] }>("/courses", {
      auth: false,
    });
    return res.courses.map(mapCourse);
  }

  async getCourseById(idOrSlug: string): Promise<CourseDetail | null> {
    try {
      const res = await apiClient.get<{ course: ApiCourseDetail }>(
        `/courses/${idOrSlug}`,
        { auth: false },
      );
      const { modules, ...rest } = res.course;
      return {
        ...mapCourse(rest),
        modules: modules.map(mapModule),
      };
    } catch (err) {
      console.error("[ApiCourseRepository.getCourseById] Error:", err);
      return null;
    }
  }

  async getMyCourses(): Promise<Course[]> {
    return this.getAvailableCourses();
  }
}

export const apiCourseRepository = new ApiCourseRepository();
