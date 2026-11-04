import type {
  LessonProgress,
  ProgressRepository,
} from "@core/ports/ProgressRepository";
import type { Enrollment } from "@core/domain/entities/Enrollment";
import type { ModuleProgress } from "@core/domain/entities/ModuleProgress";
import { enrollmentsMock } from "@mocks/enrollments.mock";
import { delay } from "@shared/utils/delay";

let enrollmentsStore = [...enrollmentsMock];
let moduleProgressStore: ModuleProgress[] = [
  {
    id: "mp-001",
    userId: "user-001",
    moduleId: "mod-001",
    completed: true,
    bestScore: 80,
    attemptsCount: 2,
    completedAt: "2026-09-12T15:04:00Z",
  },
];

export class MockProgressRepository implements ProgressRepository {
  async getEnrollmentsByUser(): Promise<Enrollment[]> {
    await delay(350);
    return enrollmentsStore;
  }

  async getEnrollment(courseId: string): Promise<Enrollment | null> {
    await delay(200);
    return enrollmentsStore.find((e) => e.courseId === courseId) ?? null;
  }

  async enrollInCourse(courseId: string): Promise<Enrollment> {
    await delay(300);
    const existing = enrollmentsStore.find((e) => e.courseId === courseId);
    if (existing) return existing;

    const enrollment: Enrollment = {
      id: `enr-${Date.now()}`,
      userId: "user-001",
      courseId,
      status: "IN_PROGRESS",
      progressPct: 0,
      startedAt: new Date().toISOString(),
    };
    enrollmentsStore = [...enrollmentsStore, enrollment];
    return enrollment;
  }

  async markLessonComplete(): Promise<void> {
    await delay(150);
  }

  async markModuleComplete(
    moduleId: string,
    score: number,
  ): Promise<ModuleProgress> {
    await delay(200);
    const existing = moduleProgressStore.find((m) => m.moduleId === moduleId);
    if (existing) {
      const updated = {
        ...existing,
        completed: true,
        bestScore: Math.max(existing.bestScore ?? 0, score),
        attemptsCount: existing.attemptsCount + 1,
        completedAt: new Date().toISOString(),
      };
      moduleProgressStore = moduleProgressStore.map((m) =>
        m.id === existing.id ? updated : m,
      );
      return updated;
    }
    const mp: ModuleProgress = {
      id: `mp-${Date.now()}`,
      userId: "user-001",
      moduleId,
      completed: true,
      bestScore: score,
      attemptsCount: 1,
      completedAt: new Date().toISOString(),
    };
    moduleProgressStore = [...moduleProgressStore, mp];
    return mp;
  }

  async getModuleProgressByCourse(): Promise<ModuleProgress[]> {
    await delay(250);
    return moduleProgressStore;
  }

  async getModuleProgress(moduleId: string): Promise<ModuleProgress | null> {
    return moduleProgressStore.find((m) => m.moduleId === moduleId) ?? null;
  }
  async getLessonProgressByCourse(): Promise<LessonProgress[]> {
    await delay(200);
    return [];
  }

  async isLessonCompleted(
    _courseId: string,
    _lessonId: string,
  ): Promise<boolean> {
    return false;
  }
}

export const mockProgressRepository = new MockProgressRepository();
