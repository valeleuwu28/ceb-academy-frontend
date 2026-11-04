export type EnrollmentStatus = "IN_PROGRESS" | "COMPLETED" | "DROPPED";

export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  status: EnrollmentStatus;
  progressPct: number; // 0..100
  startedAt: string;
  completedAt?: string;
  lastAccessAt?: string;
}
