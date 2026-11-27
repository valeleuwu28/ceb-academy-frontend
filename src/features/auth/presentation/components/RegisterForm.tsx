import { useState, type FormEvent } from "react";
import { User as UserIcon, AlertCircle } from "lucide-react";
import { Button } from "@shared/components/Button";
import { Input } from "@shared/components/Input";
import { ApiError } from "@shared/api/ApiError";
import type { RegisterCredentials } from "@features/auth/domain/RegisterCredentials";
import styles from "./RegisterForm.module.css";

interface RegisterFormProps {
  onSubmit: (credentials: RegisterCredentials) => Promise<void>;
}

export function RegisterForm({ onSubmit }: RegisterFormProps) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    if (!username.trim() || !email.trim() || !password) {
      setError("Completa todos los campos obligatorios");
      return;
    }
    if (password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres");
      return;
    }
    if (password !== confirm) {
      setError("Las contraseñas no coinciden");
      return;
    }
    setIsLoading(true);
    try {
      await onSubmit({
        username: username.trim(),
        email: email.trim(),
        password,
        fullName: fullName.trim() || undefined,
      });
    } catch (err) {
      if (err instanceof ApiError) {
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
        <h1 className={styles.title}>Crear cuenta</h1>
        <p className={styles.subtitle}>
          Regístrate para acceder a los cursos de CEB Academy
        </p>
      </div>

      {error && (
        <div className={styles.errorBox} role="alert">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      <Input
        label="Nombre de usuario *"
        type="text"
        name="username"
        placeholder="valentina"
        autoComplete="username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        fullWidth
        required
      />

      <Input
        label="Nombre completo"
        type="text"
        name="fullName"
        placeholder="Valentina Bravo"
        autoComplete="name"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        fullWidth
      />

      <Input
        label="Correo electrónico *"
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
        label="Contraseña *"
        type="password"
        name="password"
        placeholder="Mínimo 8 caracteres"
        autoComplete="new-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        fullWidth
        required
      />

      <Input
        label="Confirmar contraseña *"
        type="password"
        name="confirm"
        placeholder="Repite la contraseña"
        autoComplete="new-password"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
        fullWidth
        required
      />

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        isLoading={isLoading}
        leftIcon={!isLoading ? <UserIcon size={18} /> : undefined}
        style={{
          backgroundColor: "var(--color-primary-dark)",
          color: "var(--color-text-inverse)",
        }}
      >
        {isLoading ? "Creando cuenta..." : "Registrarme"}
      </Button>

      <p className={styles.footer}>
        ¿Ya tienes cuenta? <a href="/login">Inicia sesión</a>
      </p>
    </form>
  );
}
