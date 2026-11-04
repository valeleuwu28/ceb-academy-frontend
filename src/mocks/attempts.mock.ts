import type { QuizAttempt } from "@core/domain/entities/QuizAttempt";

/**
 * Intentos previos de Valentina (para que se vea historial).
 * En Fase 1 son de solo lectura; los nuevos se agregan en memoria.
 */
export const attemptsMock: QuizAttempt[] = [
  {
    id: "att-001",
    quizId: "quiz-001",
    userId: "user-001",
    score: 40,
    passed: false,
    startedAt: "2026-09-10T10:00:00Z",
    completedAt: "2026-09-10T10:05:00Z",
    answers: [],
  },
  {
    id: "att-002",
    quizId: "quiz-001",
    userId: "user-001",
    score: 80,
    passed: true,
    startedAt: "2026-09-12T15:00:00Z",
    completedAt: "2026-09-12T15:04:00Z",
    answers: [],
  },
];
