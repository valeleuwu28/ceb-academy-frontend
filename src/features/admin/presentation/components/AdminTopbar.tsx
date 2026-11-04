import { Link, useNavigate } from "react-router-dom";
import { Home, LogOut, User as UserIcon } from "lucide-react";
import { Button } from "@shared/components/Button";
import { Logo } from "@shared/components/Logo";
import { useAuth } from "@shared/hooks/useAuth";
import { ROUTES } from "@shared/constants/routes";
import styles from "./AdminTopbar.module.css";

export function AdminTopbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.HOME);
  };

  return (
    <header className={styles.topbar}>
      <Link to={ROUTES.ADMIN_DASHBOARD} className={styles.brand}>
        <Logo size="sm" showText={false} />
        <div className={styles.brandText}>
          <span className={styles.brandTitle}>CEB Academy</span>
          <span className={styles.brandSubtitle}>Panel Admin</span>
        </div>
      </Link>

      <div className={styles.actions}>
        <Link to={ROUTES.HOME} className={styles.link}>
          <Home size={16} />
          <span>Volver al sitio</span>
        </Link>

        {user && (
          <div className={styles.user}>
            <UserIcon size={16} />
            <span>{user.fullName ?? user.username}</span>
          </div>
        )}

        <Button
          variant="ghost"
          size="sm"
          leftIcon={<LogOut size={16} />}
          onClick={handleLogout}
        >
          Salir
        </Button>
      </div>
    </header>
  );
}
