import { NavLink } from "react-router-dom";
import {
  BookOpen,
  LayoutDashboard,
  Award,
  Library,
  Settings,
} from "lucide-react";
import { ROUTES } from "@shared/constants/routes";
import { useAuth } from "@shared/hooks/useAuth";
import styles from "./Sidebar.module.css";
import { cn } from "@shared/utils/cn";

export function Sidebar() {
  const { isAdmin } = useAuth();

  const links = [
    { to: ROUTES.DASHBOARD, label: "Inicio", icon: LayoutDashboard },
    { to: ROUTES.MY_COURSES, label: "Mis cursos", icon: BookOpen },
    { to: ROUTES.COURSES, label: "Catálogo", icon: Library },
    { to: ROUTES.CERTIFICATES, label: "Certificados", icon: Award },
  ];

  return (
    <aside className={styles.sidebar}>
      <nav className={styles.nav}>
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(styles.link, isActive && styles.active)
            }
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}

        {isAdmin && (
          <>
            <div className={styles.divider} />
            <NavLink
              to={ROUTES.ADMIN_DASHBOARD}
              className={({ isActive }) =>
                cn(styles.link, isActive && styles.active, styles.adminLink)
              }
            >
              <Settings size={18} />
              <span>Panel Admin</span>
            </NavLink>
          </>
        )}
      </nav>
    </aside>
  );
}
