import type { LessonContent } from "./LessonContent";

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  description?: string;
  order: number;
  estimatedMinutes?: number;
  contents: LessonContent[];
}
