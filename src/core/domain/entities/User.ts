export type UserRole = "admin" | "student";

export interface User {
  id: string;
  username: string;
  email: string;
  fullName: string;
  role: UserRole;
  isActive: boolean;
  emailVerified?: boolean;
  avatarUrl?: string;
  lastLoginAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
}
