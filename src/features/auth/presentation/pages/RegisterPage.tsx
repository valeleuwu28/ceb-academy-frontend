import { useNavigate } from "react-router-dom";
import { RegisterForm } from "../components/RegisterForm";
import { makeRegister } from "../../application/Register";
import { apiAuthRepository } from "../../infrastructure/ApiAuthRepository";
import { mockAuthRepository } from "../../infrastructure/MockAuthRepository";
import { useAuth } from "@shared/hooks/useAuth";
import { ROUTES } from "@shared/constants/routes";
import { ENV } from "@shared/config/env";
import type { RegisterCredentials } from "../../domain/RegisterCredentials";

const authRepository = ENV.USE_MOCKS ? mockAuthRepository : apiAuthRepository;

export function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const registerUseCase = makeRegister(authRepository);

  const handleSubmit = async (credentials: RegisterCredentials) => {
    const { user, token } = await registerUseCase(credentials);
    register({ user, token });
    navigate(ROUTES.DASHBOARD, { replace: true });
  };

  return <RegisterForm onSubmit={handleSubmit} />;
}
