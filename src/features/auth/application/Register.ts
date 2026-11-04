import type { AuthRepository } from "@core/ports/AuthRepository";
import type { RegisterCredentials } from "../domain/RegisterCredentials";
import type { User } from "@core/domain/entities/User";

export interface RegisterResult {
  user: User;
  token: string;
}

export function makeRegister(authRepository: AuthRepository) {
  return async (credentials: RegisterCredentials): Promise<RegisterResult> => {
    if (!credentials.email || !credentials.password || !credentials.username) {
      throw new Error("Todos los campos son obligatorios");
    }

    const { user, token } = await authRepository.register(credentials);
    return { user, token };
  };
}
