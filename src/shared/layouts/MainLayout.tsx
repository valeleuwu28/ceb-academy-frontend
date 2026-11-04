import { Outlet, useLocation } from "react-router-dom"; // <-- Añadimos useLocation
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";
import { Footer } from "./Footer";
import styles from "./MainLayout.module.css";
import { cn } from "@shared/utils/cn";

export function MainLayout() {
  const location = useLocation();

  // Si la URL incluye "/lessons/", estamos viendo una lección
  const isLessonPage = location.pathname.includes("/lessons/");

  return (
    <div className={styles.layout}>
      <Navbar />
      <div className={styles.body}>
        {/* Solo mostramos el Sidebar global si NO estamos en una lección */}
        {!isLessonPage && <Sidebar />}

        {/* Si estamos en una lección, el contenido ocupa todo el ancho */}
        <main
          className={cn(
            styles.content,
            isLessonPage && styles.fullWidthContent,
          )}
        >
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}
