import type { AuthRepository, AuthResponse } from "@core/ports/AuthRepository";
import type { LoginCredentials } from "../domain/LoginCredentials";
import type { RegisterCredentials } from "../domain/RegisterCredentials";
import type { User } from "@core/domain/entities/User";
import { AuthError } from "@core/domain/errors/AuthError";
import { usersMock } from "@mocks/users.mock";
import { delay } from "@shared/utils/delay";
import { tokenStorage } from "@shared/api/tokenStorage";

export class MockAuthRepository implements AuthRepository {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    await delay(600);

    const found = usersMock.find(
      (u) =>
        u.email.toLowerCase() === credentials.email.toLowerCase().trim() &&
        u.password === credentials.password,
    );

    if (!found) throw new AuthError("Correo o contraseña incorrectos");

    const { password: _password, ...user } = found;
    const token = `mock-token-${user.id}-${Date.now()}`;

    tokenStorage.setToken(token);
    tokenStorage.setUser(user);

    return { user, token };
  }

  async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    await delay(600);

    const newUser: User = {
      id: `user-${Date.now()}`,
      username: credentials.username,
      email: credentials.email,
      fullName: credentials.fullName ?? "",
      role: "student",
      isActive: true,
    };

    const token = `mock-token-${newUser.id}-${Date.now()}`;
    tokenStorage.setToken(token);
    tokenStorage.setUser(newUser);

    return { user: newUser, token };
  }

  async logout(): Promise<void> {
    await delay(200);
    tokenStorage.clear();
  }

  async getCurrentUser(): Promise<User | null> {
    return tokenStorage.getUser<User>();
  }
}

export const mockAuthRepository = new MockAuthRepository();
