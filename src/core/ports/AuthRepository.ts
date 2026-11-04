import type { User } from "@core/domain/entities/User";
import type { LoginCredentials } from "@features/auth/domain/LoginCredentials";
import type { RegisterCredentials } from "@features/auth/domain/RegisterCredentials";

export interface AuthResponse {
  user: User;
  token: string;
}

export interface AuthRepository {
  login(credentials: LoginCredentials): Promise<AuthResponse>;
  register(credentials: RegisterCredentials): Promise<AuthResponse>;
  logout(): Promise<void>;
  getCurrentUser(): Promise<User | null>;
}
