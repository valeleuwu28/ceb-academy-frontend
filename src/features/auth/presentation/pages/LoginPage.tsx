import { useNavigate, useLocation } from "react-router-dom";
import { LoginForm } from "../components/LoginForm";
import { makeLogin } from "../../application/Login";
import { apiAuthRepository } from "../../infrastructure/ApiAuthRepository";
import { mockAuthRepository } from "../../infrastructure/MockAuthRepository";
import { useAuth } from "@shared/hooks/useAuth";
import { ROUTES } from "@shared/constants/routes";
import { ENV } from "@shared/config/env";
import type { LoginCredentials } from "../../domain/LoginCredentials";

const authRepository = ENV.USE_MOCKS ? mockAuthRepository : apiAuthRepository;

interface LocationState {
  from?: { pathname: string };
}

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const loginUseCase = makeLogin(authRepository);

  const handleSubmit = async (credentials: LoginCredentials) => {
    const { user, token } = await loginUseCase(credentials);
    login({ user, token });

    const state = location.state as LocationState | null;
    const redirectTo = state?.from?.pathname ?? ROUTES.DASHBOARD;
    navigate(redirectTo, { replace: true });
  };

  return <LoginForm onSubmit={handleSubmit} />;
}
