import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  Award,
  Settings,
} from "lucide-react";
import { ROUTES } from "@shared/constants/routes";
import styles from "./AdminSidebar.module.css";
import { cn } from "@shared/utils/cn";

const links = [
  {
    to: ROUTES.ADMIN_DASHBOARD,
    label: "Dashboard",
    icon: LayoutDashboard,
    end: true,
  },
  { to: ROUTES.ADMIN_COURSES, label: "Cursos", icon: BookOpen },
];

export function AdminSidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <span className={styles.badge}>Admin</span>
      </div>
      <nav className={styles.nav}>
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(styles.link, isActive && styles.active)
            }
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className={styles.footer}>
        <p className={styles.footerText}>
          CEB Academy
          <br />
          <span>Panel de administración</span>
        </p>
      </div>
    </aside>
  );
}
