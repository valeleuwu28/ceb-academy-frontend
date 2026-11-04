import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { User } from "@core/domain/entities/User";
import { tokenStorage } from "@shared/api/tokenStorage";
import { ENV } from "@shared/config/env";
import { apiAuthRepository } from "@features/auth/infrastructure/ApiAuthRepository";
import { mockAuthRepository } from "@features/auth/infrastructure/MockAuthRepository";

const authRepository = ENV.USE_MOCKS ? mockAuthRepository : apiAuthRepository;

interface AuthContextValue {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (payload: { user: User; token: string }) => void;
  register: (payload: { user: User; token: string }) => void;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined,
);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Rehidratar sesión al montar
  useEffect(() => {
    let cancelled = false;

    (async () => {
      const storedToken = tokenStorage.getToken();
      const storedUser = tokenStorage.getUser<User>();

      if (!storedToken) {
        if (!cancelled) setIsLoading(false);
        return;
      }

      // Optimistic: usamos el user guardado mientras verificamos con el back
      if (storedUser && !cancelled) setUser(storedUser);
      if (!cancelled) setToken(storedToken);

      try {
        const verified = await authRepository.getCurrentUser();
        if (cancelled) return;

        if (verified) {
          setUser(verified);
        } else {
          setUser(null);
          setToken(null);
        }
      } catch {
        if (!cancelled) {
          setUser(null);
          setToken(null);
          tokenStorage.clear();
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const login = useCallback((payload: { user: User; token: string }) => {
    tokenStorage.setToken(payload.token);
    tokenStorage.setUser(payload.user);
    setUser(payload.user);
    setToken(payload.token);
  }, []);

  const register = useCallback((payload: { user: User; token: string }) => {
    tokenStorage.setToken(payload.token);
    tokenStorage.setUser(payload.user);
    setUser(payload.user);
    setToken(payload.token);
  }, []);

  const logout = useCallback(async () => {
    await authRepository.logout();
    setUser(null);
    setToken(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(user && token),
      isLoading,
      login,
      register,
      logout,
    }),
    [user, token, isLoading, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
