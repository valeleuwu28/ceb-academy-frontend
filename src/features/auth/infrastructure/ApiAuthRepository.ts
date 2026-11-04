import type { AuthRepository, AuthResponse } from "@core/ports/AuthRepository";
import type { LoginCredentials } from "../domain/LoginCredentials";
import type { RegisterCredentials } from "../domain/RegisterCredentials";
import type { User } from "@core/domain/entities/User";
import { apiClient } from "@shared/api/ApiClient";
import { tokenStorage } from "@shared/api/tokenStorage";

/**
 * Forma de la respuesta del backend.
 * Los nombres en snake_case se mapean a camelCase en el dominio.
 */
interface ApiUser {
  id: number;
  username: string;
  email: string;
  fullName: string | null;
  role: "admin" | "student";
  isActive: boolean;
  emailVerified: boolean;
  lastLoginAt: string | null;
  createdAt: string;
  updatedAt: string;
}

interface AuthApiResponse {
  user: ApiUser;
  token: string;
}

function mapUser(api: ApiUser): User {
  return {
    id: String(api.id),
    username: api.username,
    email: api.email,
    fullName: api.fullName ?? "",
    role: api.role,
    isActive: api.isActive,
  };
}

export class ApiAuthRepository implements AuthRepository {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const res = await apiClient.post<AuthApiResponse>(
      "/auth/login",
      {
        identifier: credentials.email, // acepta email o username
        password: credentials.password,
      },
      { auth: false },
    );

    tokenStorage.setToken(res.token);
    tokenStorage.setUser(mapUser(res.user));

    return { user: mapUser(res.user), token: res.token };
  }

  async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    const res = await apiClient.post<AuthApiResponse>(
      "/auth/register",
      {
        username: credentials.username,
        email: credentials.email,
        password: credentials.password,
        fullName: credentials.fullName,
      },
      { auth: false },
    );

    tokenStorage.setToken(res.token);
    tokenStorage.setUser(mapUser(res.user));

    return { user: mapUser(res.user), token: res.token };
  }

  async logout(): Promise<void> {
    try {
      await apiClient.post("/auth/logout");
    } catch {
      // Ignoramos errores de red al cerrar sesión
    }
    tokenStorage.clear();
  }

  async getCurrentUser(): Promise<User | null> {
    const token = tokenStorage.getToken();
    if (!token) return null;

    try {
      const res = await apiClient.get<{ user: ApiUser }>("/auth/me");
      const user = mapUser(res.user);
      tokenStorage.setUser(user);
      return user;
    } catch {
      tokenStorage.clear();
      return null;
    }
  }
}

export const apiAuthRepository = new ApiAuthRepository();
