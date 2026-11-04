import type { Lesson } from "@core/domain/entities/Lesson";

export interface LessonWithContext extends Lesson {
  previousLessonId: string | null;
  nextLessonId: string | null;
  moduleTitle: string;
  moduleOrderNumber: number;
  totalLessonsInModule: number;
}

export interface LessonRepository {
  getLessonById(id: string): Promise<LessonWithContext | null>;
  getLessonsByModule(moduleId: string): Promise<Lesson[]>;
}
