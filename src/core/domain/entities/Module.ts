import type { Lesson } from "./Lesson";
import type { Quiz } from "./Quiz";

export interface Module {
  id: string;
  courseId: string;
  title: string;
  description?: string;
  order: number;
  passingScore: number;
  lessons: Lesson[];
  quiz: Quiz | null; // ← NUEVO
}
