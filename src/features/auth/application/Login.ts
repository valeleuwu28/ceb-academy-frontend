import type { AuthRepository } from "@core/ports/AuthRepository";
import type { LoginCredentials } from "../domain/LoginCredentials";
import type { User } from "@core/domain/entities/User";

export interface LoginResult {
  user: User;
  token: string;
}

export function makeLogin(authRepository: AuthRepository) {
  return async (credentials: LoginCredentials): Promise<LoginResult> => {
    if (!credentials.email || !credentials.password) {
      throw new Error("Email y contraseña son obligatorios");
    }

    const { user, token } = await authRepository.login(credentials);
    return { user, token };
  };
}
