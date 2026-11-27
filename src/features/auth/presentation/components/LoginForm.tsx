import { useState, type FormEvent } from "react";
import { Mail, Lock, AlertCircle } from "lucide-react";
import { Button } from "@shared/components/Button";
import { Input } from "@shared/components/Input";
import { Logo } from "@shared/components/Logo";
import { AuthError } from "@core/domain/errors/AuthError";
import type { LoginCredentials } from "@features/auth/domain/LoginCredentials";
import styles from "./LoginForm.module.css";
import { ApiError } from "@shared/api/ApiError";

interface LoginFormProps {
  onSubmit: (credentials: LoginCredentials) => Promise<void>;
}

export function LoginForm({ onSubmit }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    if (!email.trim() || !password) {
      setError("Completa todos los campos");
      return;
    }
    setIsLoading(true);
    try {
      await onSubmit({ email: email.trim(), password });
    } catch (err) {
      if (err instanceof ApiError || err instanceof AuthError) {
        setError(err.message);
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Ocurrió un error inesperado");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.header}>
        <img
          src="../assets/images/logo-ceb-blanco.png"
          alt="Logo CEB Academy"
          className={styles.logo}
        />

        <h1 className={styles.title}>Iniciar sesión</h1>
        <p className={styles.subtitle}>Accede a tu cuenta de CEB Academy</p>
      </div>

      {error && (
        <div className={styles.errorBox} role="alert">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      <Input
        label="Correo electrónico"
        type="email"
        name="email"
        placeholder="tucorreo@ceb.bo"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        fullWidth
        required
      />

      <Input
        label="Contraseña"
        type="password"
        name="password"
        placeholder="••••••••"
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        fullWidth
        required
      />

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        isLoading={isLoading}
        leftIcon={!isLoading ? <Lock size={18} /> : undefined}
        style={{
          backgroundColor: "var(--color-primary-dark)",
          color: "var(--color-text-inverse)",
        }}
      >
        {isLoading ? "Ingresando..." : "Ingresar"}
      </Button>

      <div className={styles.footer}>
        ¿No tienes cuenta? <a href="/register">Regístrate</a>
      </div>

      <div className={styles.hint}>
        <Mail size={14} />
        <span>
          Demo: <strong>valentina2@ceb.bo</strong> /{" "}
          <strong>ceb2026segura</strong>
        </span>
      </div>
    </form>
  );
}
