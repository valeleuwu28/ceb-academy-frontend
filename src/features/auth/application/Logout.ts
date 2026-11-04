import type { AuthRepository } from "@core/ports/AuthRepository";

export function makeLogout(authRepository: AuthRepository) {
  return async (): Promise<void> => {
    await authRepository.logout();
  };
}
