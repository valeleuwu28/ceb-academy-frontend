import type { AuthRepository } from "@core/ports/AuthRepository";
import type { User } from "@core/domain/entities/User";

export function makeGetCurrentUser(authRepository: AuthRepository) {
  return async (): Promise<User | null> => {
    return authRepository.getCurrentUser();
  };
}
