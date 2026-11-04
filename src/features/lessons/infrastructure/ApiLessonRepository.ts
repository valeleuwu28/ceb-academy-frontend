import type {
  LessonRepository,
  LessonWithContext,
} from "@core/ports/LessonRepository";
import type { Lesson } from "@core/domain/entities/Lesson";
import type { LessonContent } from "@core/domain/entities/LessonContent";
import { apiClient } from "@shared/api/ApiClient";

interface ApiLesson {
  id: number;
  moduleId: number;
  title: string;
  description: string | null;
  orderNumber: number;
  estimatedMinutes: number | null;
  contents: Array<{
    id: number;
    type: string;
    order: number;
    isRequired: boolean;
    data: unknown;
  }>;
  previousLessonId: number | null;
  nextLessonId: number | null;
  moduleTitle: string;
  moduleOrderNumber: number;
  totalLessonsInModule: number;
}

function mapContent(item: ApiLesson["contents"][number]): LessonContent | null {
  const data = item.data as Record<string, unknown> | null;
  if (!data) return null;

  switch (item.type) {
    case "TEXT":
      return {
        id: String(item.id),
        type: "TEXT",
        order: item.order,
        title: (data.title as string) ?? undefined,
        body: (data.body as string) ?? "",
      };

    case "IMAGE":
      return {
        id: String(item.id),
        type: "IMAGE",
        order: item.order,
        url: (data.url as string) ?? "",
        alt: (data.alt as string) ?? (data.title as string) ?? "",
        caption: (data.caption as string) ?? undefined,
      };

    case "VIDEO":
      return {
        id: String(item.id),
        type: "VIDEO",
        order: item.order,
        url: (data.url as string) ?? "",
        thumbnailUrl: (data.thumbnailUrl as string) ?? undefined,
        title: (data.title as string) ?? undefined,
      };

    case "PDF":
      return {
        id: String(item.id),
        type: "PDF",
        order: item.order,
        url: (data.url as string) ?? "",
        title: (data.title as string) ?? "Documento PDF",
      };

    case "AUDIO":
      return {
        id: String(item.id),
        type: "AUDIO",
        order: item.order,
        url: (data.url as string) ?? "",
        title: (data.title as string) ?? "Audio",
      };

    case "FLASHCARD":
      return {
        id: String(item.id),
        type: "FLASHCARD",
        order: item.order,
        cards: (data.cards as Array<{ front: string; back: string }>) ?? [],
      };

    case "TABS":
      return {
        id: String(item.id),
        type: "TABS",
        order: item.order,
        tabs: (data.tabs as Array<{ title: string; content: string }>) ?? [],
      };

    default:
      return null;
  }
}

function mapLesson(api: ApiLesson): LessonWithContext {
  const contents = api.contents
    .map(mapContent)
    .filter((c): c is LessonContent => c !== null);

  return {
    id: String(api.id),
    moduleId: String(api.moduleId),
    title: api.title,
    description: api.description ?? undefined,
    order: api.orderNumber,
    estimatedMinutes: api.estimatedMinutes ?? undefined,
    contents,
    previousLessonId:
      api.previousLessonId !== null ? String(api.previousLessonId) : null,
    nextLessonId: api.nextLessonId !== null ? String(api.nextLessonId) : null,
    moduleTitle: api.moduleTitle,
    moduleOrderNumber: api.moduleOrderNumber,
    totalLessonsInModule: api.totalLessonsInModule,
  };
}

export class ApiLessonRepository implements LessonRepository {
  async getLessonById(id: string): Promise<LessonWithContext | null> {
    try {
      const res = await apiClient.get<{ lesson: ApiLesson }>(`/lessons/${id}`);
      return mapLesson(res.lesson);
    } catch (err) {
      console.error("[ApiLessonRepository.getLessonById] Error:", err);
      return null;
    }
  }

  async getLessonsByModule(_moduleId: string): Promise<Lesson[]> {
    // No usado por ahora (el backend ya devuelve siblings en /lessons/:id)
    return [];
  }
}

export const apiLessonRepository = new ApiLessonRepository();
