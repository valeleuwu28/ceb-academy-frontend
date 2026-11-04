import { Link } from "react-router-dom";
import { ROUTES } from "@shared/constants/routes";
import { APP_NAME } from "@shared/constants/app";
import styles from "./PublicFooter.module.css";
import { Logo } from "@shared/components/Logo";

export function PublicFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.col}>
          <div>
            <span className={styles.logo}>
              <Link to={ROUTES.HOME} className={styles.brand}>
                <Logo size="md" />
              </Link>
            </span>
            <span>{APP_NAME}</span>
          </div>
          <p className={styles.brandText}>
            Plataforma de formación virtual de la Conferencia Episcopal
            Boliviana.
          </p>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Navegación</h4>
          <ul className={styles.list}>
            <li>
              <a href="#cursos">Cursos</a>
            </li>
            <li>
              <a href="#nosotros">Sobre nosotros</a>
            </li>
            <li>
              <a href="#beneficios">Beneficios</a>
            </li>
            <li>
              <a href="#contacto">Contacto</a>
            </li>
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Cuenta</h4>
          <ul className={styles.list}>
            <li>
              <Link to={ROUTES.LOGIN}>Iniciar sesión</Link>
            </li>
            <li>
              <Link to={ROUTES.LOGIN}>Crear cuenta</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>
          © {new Date().getFullYear()} Conferencia Episcopal Boliviana. Todos
          los derechos reservados. Made By Valentina Bravo
        </p>
      </div>
    </footer>
  );
}
