import type {
  LessonRepository,
  LessonWithContext,
} from "@core/ports/LessonRepository";
import type { Lesson } from "@core/domain/entities/Lesson";
import { lessonsMock } from "@mocks/lessons.mock";
import { modulesMock } from "@mocks/modules.mock";
import { delay } from "@shared/utils/delay";

export class MockLessonRepository implements LessonRepository {
  async getLessonById(id: string): Promise<LessonWithContext | null> {
    await delay(300);
    const lesson = lessonsMock.find((l) => l.id === id);
    if (!lesson) return null;

    const siblings = lessonsMock
      .filter((l) => l.moduleId === lesson.moduleId)
      .sort((a, b) => a.order - b.order);

    const idx = siblings.findIndex((l) => l.id === lesson.id);
    const module = modulesMock.find((m) => m.id === lesson.moduleId);

    return {
      ...lesson,
      previousLessonId: idx > 0 ? siblings[idx - 1].id : null,
      nextLessonId: idx < siblings.length - 1 ? siblings[idx + 1].id : null,
      moduleTitle: module?.title ?? "",
      moduleOrderNumber: module?.order ?? 1,
      totalLessonsInModule: siblings.length,
    };
  }

  async getLessonsByModule(moduleId: string): Promise<Lesson[]> {
    await delay(200);
    return lessonsMock
      .filter((l) => l.moduleId === moduleId)
      .sort((a, b) => a.order - b.order);
  }
}

export const mockLessonRepository = new MockLessonRepository();
