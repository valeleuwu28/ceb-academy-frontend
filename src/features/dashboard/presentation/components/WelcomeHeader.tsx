import type { User } from "@core/domain/entities/User";
import styles from "./WelcomeHeader.module.css";

interface WelcomeHeaderProps {
  user: User;
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Buenos días";
  if (hour < 19) return "Buenas tardes";
  return "Buenas noches";
}

export function WelcomeHeader({ user }: WelcomeHeaderProps) {
  const firstName = user.fullName?.split(" ")[0] ?? user.username;
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>
        {getGreeting()}, {firstName} !
      </h1>
      <p className={styles.subtitle}>Continúa tu formación donde la dejaste.</p>
    </header>
  );
}
