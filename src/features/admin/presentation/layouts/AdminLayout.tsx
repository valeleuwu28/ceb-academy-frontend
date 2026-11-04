import { Outlet } from "react-router-dom";
import { AdminTopbar } from "../components/AdminTopbar";
import { AdminSidebar } from "../components/AdminSidebar";
import styles from "./AdminLayout.module.css";

export function AdminLayout() {
  return (
    <div className={styles.layout}>
      <AdminTopbar />
      <div className={styles.body}>
        <AdminSidebar />
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
