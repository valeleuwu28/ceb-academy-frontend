import type { Enrollment } from "@core/domain/entities/Enrollment";
import type { ModuleProgress } from "@core/domain/entities/ModuleProgress";

export interface LessonProgress {
  id: string;
  enrollmentId: string;
  lessonId: string;
  completed: boolean;
  completedAt?: string;
}

export interface ProgressRepository {
  getEnrollmentsByUser(): Promise<Enrollment[]>;
  getEnrollment(courseId: string): Promise<Enrollment | null>;
  enrollInCourse(courseId: string): Promise<Enrollment>;

  markLessonComplete(lessonId: string): Promise<void>;
  markModuleComplete(moduleId: string, score: number): Promise<ModuleProgress>;

  getModuleProgressByCourse(courseId: string): Promise<ModuleProgress[]>;
  getModuleProgress(moduleId: string): Promise<ModuleProgress | null>;

  getLessonProgressByCourse(courseId: string): Promise<LessonProgress[]>;
  isLessonCompleted(courseId: string, lessonId: string): Promise<boolean>;
}
