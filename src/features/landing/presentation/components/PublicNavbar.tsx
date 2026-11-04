import { Link, useNavigate } from "react-router-dom";
import { LogIn, LayoutDashboard, UserPlus } from "lucide-react";
import { Button } from "@shared/components/Button";
import { Logo } from "@shared/components/Logo";
import { useAuth } from "@shared/hooks/useAuth";
import { ROUTES } from "@shared/constants/routes";
import styles from "./PublicNavbar.module.css";

export function PublicNavbar() {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className={styles.navbar}>
      <div className={styles.container}>
        <Link to={ROUTES.HOME} className={styles.brand}>
          <Logo size="md" />
        </Link>

        <nav className={styles.links}>
          <button onClick={() => scrollTo("cursos")} className={styles.link}>
            Cursos
          </button>
          <button onClick={() => scrollTo("nosotros")} className={styles.link}>
            Sobre nosotros
          </button>
          <button
            onClick={() => scrollTo("beneficios")}
            className={styles.link}
          >
            Beneficios
          </button>
          <button onClick={() => scrollTo("contacto")} className={styles.link}>
            Contacto
          </button>
        </nav>

        <div className={styles.actions}>
          {isAuthenticated ? (
            <>
              <span className={styles.user}>
                {user?.fullName?.split(" ")[0] ?? user?.username}
              </span>
              <Button
                variant="primary"
                size="sm"
                leftIcon={<LayoutDashboard size={16} />}
                onClick={() => navigate(ROUTES.DASHBOARD)}
              >
                Mi panel
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate(ROUTES.LOGIN)}
              >
                Iniciar sesión
              </Button>
              <Button
                variant="primary"
                size="sm"
                leftIcon={<UserPlus size={16} />}
                onClick={() => navigate(ROUTES.REGISTER)}
              >
                Crear cuenta
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
