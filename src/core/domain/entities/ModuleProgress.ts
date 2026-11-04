export interface ModuleProgress {
  id: string;
  userId: string;
  moduleId: string;
  completed: boolean;
  bestScore: number | null;
  attemptsCount: number;
  completedAt?: string;
}
