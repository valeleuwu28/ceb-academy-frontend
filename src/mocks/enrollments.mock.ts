import type { Enrollment } from "@core/domain/entities/Enrollment";

/**
 * IMPORTANTE: estos mocks representan inscripciones
 * MÚLTIPLES en paralelo (Opción B).
 *
 * El usuario "user-001" (Valentina) tiene 3 cursos:
 * - 2 en progreso
 * - 1 completado
 */
export const enrollmentsMock: Enrollment[] = [
  {
    id: "enr-001",
    userId: "user-001",
    courseId: "course-001",
    status: "IN_PROGRESS",
    progressPct: 65,
    startedAt: "2026-08-15T10:00:00Z",
    lastAccessAt: "2026-09-20T18:30:00Z",
  },
  {
    id: "enr-002",
    userId: "user-001",
    courseId: "course-002",
    status: "IN_PROGRESS",
    progressPct: 30,
    startedAt: "2026-09-01T09:00:00Z",
    lastAccessAt: "2026-09-18T20:00:00Z",
  },
  {
    id: "enr-003",
    userId: "user-001",
    courseId: "course-003",
    status: "COMPLETED",
    progressPct: 100,
    startedAt: "2026-06-01T10:00:00Z",
    completedAt: "2026-07-15T16:00:00Z",
  },
  {
    id: "enr-004",
    userId: "user-002",
    courseId: "course-001",
    status: "IN_PROGRESS",
    progressPct: 45,
    startedAt: "2026-09-10T10:00:00Z",
  },
];
