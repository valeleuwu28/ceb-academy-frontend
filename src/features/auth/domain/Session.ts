import type { User } from "@core/domain/entities/User";

export interface Session {
  user: User;
  token: string;
  expiresAt: string;
}
