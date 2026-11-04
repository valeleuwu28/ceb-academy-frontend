import { useEffect, useState } from "react";
import { BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { Spinner } from "@shared/components/Spinner";
import { EmptyState } from "@shared/components/EmptyState";
import { Button } from "@shared/components/Button";
import { CourseProgressCard } from "../components/CourseProgressCard2";
import { useAuth } from "@shared/hooks/useAuth";
import { ROUTES } from "@shared/constants/routes";
import {
  makeGetMyCourses,
  type MyCourse,
} from "../../application/GetMyCourses";
import { courseRepository, progressRepository } from "@shared/repositories";
import styles from "./MyCoursesPage.module.css";

type TabType = "all" | "in-progress" | "completed";

export function MyCoursesPage() {
  const { user } = useAuth();
  const [items, setItems] = useState<MyCourse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>("all");

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    setIsLoading(true);

    const getMyCourses = makeGetMyCourses(courseRepository, progressRepository);

    getMyCourses(user.id)
      .then((result) => {
        if (!cancelled) setItems(result);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [user]);

  if (isLoading) {
    return (
      <div className={styles.loadingWrapper}>
        <Spinner size="lg" label="Cargando tus cursos..." />
      </div>
    );
  }

  const inProgress = items.filter((i) => i.enrollment.status === "IN_PROGRESS");
  const completed = items.filter((i) => i.enrollment.status === "COMPLETED");

  const showInProgress = activeTab === "all" || activeTab === "in-progress";
  const showCompleted = activeTab === "all" || activeTab === "completed";

  return (
    <div className={styles.page}>
      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <span className={styles.kicker}>Mi aprendizaje / Mis cursos</span>
          <h1 className={styles.title}>Tu camino de formación</h1>
          <p className={styles.subtitle}>
            Retoma tus cursos y celebra lo que ya has aprendido.
          </p>
        </div>
        <Link to={ROUTES.COURSES}>
          <Button variant="outline">Explorar catálogo</Button>
        </Link>
      </header>

      {/* TABS */}
      {items.length > 0 && (
        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${activeTab === "all" ? styles.activeTab : ""}`}
            onClick={() => setActiveTab("all")}
          >
            Todos ({items.length})
          </button>
          <button
            className={`${styles.tab} ${activeTab === "in-progress" ? styles.activeTab : ""}`}
            onClick={() => setActiveTab("in-progress")}
          >
            En progreso ({inProgress.length})
          </button>
          <button
            className={`${styles.tab} ${activeTab === "completed" ? styles.activeTab : ""}`}
            onClick={() => setActiveTab("completed")}
          >
            Completados ({completed.length})
          </button>
        </div>
      )}

      {items.length === 0 ? (
        <EmptyState
          icon={<BookOpen size={48} />}
          title="Aún no tienes cursos"
          description="Explora el catálogo e inscríbete en tu primer curso."
          action={
            <Link to={ROUTES.COURSES}>
              <Button variant="primary">Ver catálogo</Button>
            </Link>
          }
        />
      ) : (
        <div className={styles.content}>
          {/* SECCIÓN EN PROGRESO */}
          {showInProgress && inProgress.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Sigue donde te quedaste</h2>
              <div className={styles.grid}>
                {inProgress.map((item) => (
                  <CourseProgressCard
                    key={item.course.id}
                    data={item}
                    variant="in-progress"
                  />
                ))}
              </div>
            </section>
          )}

          {/* SECCIÓN COMPLETADOS */}
          {showCompleted && completed.length > 0 && (
            <section className={styles.section}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>
                  Aprendizajes que ya te acompañan
                </h2>
                <Link to={ROUTES.CERTIFICATES} className={styles.sectionLink}>
                  Ver certificados →
                </Link>
              </div>
              <div className={styles.grid}>
                {completed.map((item) => (
                  <CourseProgressCard
                    key={item.course.id}
                    data={item}
                    variant="completed"
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
