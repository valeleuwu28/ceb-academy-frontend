import type {
  ProgressRepository,
  LessonProgress,
} from "@core/ports/ProgressRepository";
import type { Enrollment } from "@core/domain/entities/Enrollment";
import type { ModuleProgress } from "@core/domain/entities/ModuleProgress";
import { apiClient } from "@shared/api/ApiClient";

interface ApiEnrollment {
  id: number;
  userId: number;
  courseId: number;
  status: "IN_PROGRESS" | "COMPLETED" | "DROPPED";
  progressPct: number;
  startedAt: string;
  completedAt: string | null;
  lastAccessAt: string | null;
}

interface ApiModuleProgress {
  id: number;
  enrollmentId: number;
  moduleId: number;
  completed: boolean;
  bestScore: number | null;
  attemptsCount: number;
  completedAt: string | null;
}

interface ApiLessonProgress {
  id: number;
  enrollmentId: number;
  lessonId: number;
  completed: boolean;
  completedAt: string | null;
}

function mapEnrollment(api: ApiEnrollment): Enrollment {
  return {
    id: String(api.id),
    userId: String(api.userId),
    courseId: String(api.courseId),
    status: api.status,
    progressPct: Number(api.progressPct),
    startedAt: api.startedAt,
    completedAt: api.completedAt ?? undefined,
    lastAccessAt: api.lastAccessAt ?? undefined,
  };
}

function mapModuleProgress(api: ApiModuleProgress): ModuleProgress {
  return {
    id: String(api.id),
    userId: "",
    moduleId: String(api.moduleId),
    completed: api.completed,
    bestScore: api.bestScore,
    attemptsCount: api.attemptsCount,
    completedAt: api.completedAt ?? undefined,
  };
}

function mapLessonProgress(api: ApiLessonProgress): LessonProgress {
  return {
    id: String(api.id),
    enrollmentId: String(api.enrollmentId),
    lessonId: String(api.lessonId),
    completed: api.completed,
    completedAt: api.completedAt ?? undefined,
  };
}

export class ApiProgressRepository implements ProgressRepository {
  async getEnrollmentsByUser(): Promise<Enrollment[]> {
    const res = await apiClient.get<{ enrollments: ApiEnrollment[] }>(
      "/enrollments/me",
    );
    return res.enrollments.map(mapEnrollment);
  }

  async getEnrollment(courseId: string): Promise<Enrollment | null> {
    const all = await this.getEnrollmentsByUser();
    return all.find((e) => e.courseId === courseId) ?? null;
  }

  async enrollInCourse(courseId: string): Promise<Enrollment> {
    const res = await apiClient.post<{ enrollment: ApiEnrollment }>(
      "/enrollments",
      { courseId: Number(courseId) },
    );
    return mapEnrollment(res.enrollment);
  }

  async markLessonComplete(lessonId: string): Promise<void> {
    await apiClient.post(`/progress/lessons/${lessonId}/complete`);
  }

  async markModuleComplete(
    moduleId: string,
    score: number,
  ): Promise<ModuleProgress> {
    const res = await apiClient.post<{ moduleProgress: ApiModuleProgress }>(
      `/progress/modules/${moduleId}/complete`,
      { score },
    );
    return mapModuleProgress(res.moduleProgress);
  }

  async getModuleProgressByCourse(courseId: string): Promise<ModuleProgress[]> {
    try {
      const res = await apiClient.get<{ modules: ApiModuleProgress[] }>(
        `/progress/courses/${courseId}/modules`,
      );
      return res.modules.map(mapModuleProgress);
    } catch (err) {
      console.error(
        "[ApiProgressRepository.getModuleProgressByCourse] Error:",
        err,
      );
      return [];
    }
  }

  async getModuleProgress(_moduleId: string): Promise<ModuleProgress | null> {
    return null;
  }

  async getLessonProgressByCourse(courseId: string): Promise<LessonProgress[]> {
    try {
      const res = await apiClient.get<{ lessons: ApiLessonProgress[] }>(
        `/progress/courses/${courseId}/lessons`,
      );
      return res.lessons.map(mapLessonProgress);
    } catch (err) {
      console.error(
        "[ApiProgressRepository.getLessonProgressByCourse] Error:",
        err,
      );
      return [];
    }
  }

  async isLessonCompleted(
    courseId: string,
    lessonId: string,
  ): Promise<boolean> {
    const all = await this.getLessonProgressByCourse(courseId);
    return all.some((l) => l.lessonId === lessonId && l.completed);
  }
}

export const apiProgressRepository = new ApiProgressRepository();
