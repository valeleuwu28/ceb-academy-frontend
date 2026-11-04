import { Link, useNavigate } from "react-router-dom";
import { LogOut, User as UserIcon, Home } from "lucide-react";
import { useAuth } from "@shared/hooks/useAuth";
import { ROUTES } from "@shared/constants/routes";
import styles from "./Navbar.module.css";
import { Logo } from "../components/Logo";

export function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.HOME);
  };

  return (
    <header className={styles.navbar}>
      <Link to={ROUTES.HOME} className={styles.brand}>
        <Logo size="md" />
      </Link>

      <div className={styles.actions}>
        <Link to={ROUTES.HOME} className={styles.homeLink}>
          <Home size={16} />
          <span>Inicio</span>
        </Link>

        {user && (
          <div className={styles.user}>
            <UserIcon size={18} />
            <span>{user.fullName ?? user.username}</span>
          </div>
        )}
        <button
          onClick={handleLogout}
          className={styles.logoutBtn}
          aria-label="Cerrar sesión"
        >
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
}
