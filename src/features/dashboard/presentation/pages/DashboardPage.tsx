import { useEffect, useState } from "react";
import { useAuth } from "@shared/hooks/useAuth";
import { Spinner } from "@shared/components/Spinner";
import { WelcomeHeader } from "../components/WelcomeHeader";
import { ContinueCourseCard } from "../components/ContinueCourseCard";
import { InProgressCoursesList } from "../components/InProgressCoursesList";
import { CompletedCoursesList } from "../components/CompletedCoursesList";
import { Link } from "react-router-dom";
import { ROUTES } from "@shared/constants/routes";
import { BookOpen, CheckCircle, Award } from "lucide-react";
import {
  makeGetDashboardData,
  type DashboardData,
} from "../../application/GetDashboardData";
import styles from "./DashboardPage.module.css";
import { courseRepository, progressRepository } from "@shared/repositories";

export function DashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const getDashboardData = makeGetDashboardData(
      courseRepository,
      progressRepository,
    );

    let cancelled = false;
    setIsLoading(true);

    getDashboardData(user.id)
      .then((result) => {
        if (!cancelled) setData(result);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [user]);

  if (!user) return null;

  if (isLoading || !data) {
    return (
      <div className={styles.loadingWrapper}>
        <Spinner size="lg" label="Cargando tu dashboard..." />
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <WelcomeHeader user={user} />

      {/* Fila de Estadísticas */}
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <BookOpen size={24} strokeWidth={1.5} />
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{data.inProgress.length}</span>
            <span className={styles.statLabel}>Cursos en progreso</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <CheckCircle size={24} strokeWidth={1.5} />
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{data.completed.length}</span>
            <span className={styles.statLabel}>Cursos completados</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <Award size={24} strokeWidth={1.5} />
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{data.completed.length}</span>
            <span className={styles.statLabel}>Certificados obtenidos</span>
          </div>
        </div>
      </div>

      {data.continueCourse && <ContinueCourseCard data={data.continueCourse} />}

      {/* Grid de dos columnas para las listas */}
      <div className={styles.listsGrid}>
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>En progreso</h2>
            <Link to={ROUTES.COURSES} className={styles.sectionLink}>
              Tomar mas Cursos→
            </Link>
          </div>
          <InProgressCoursesList courses={data.inProgress} />
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Completados</h2>
            <Link to={ROUTES.COURSES} className={styles.sectionLink}>
              Ver todos →
            </Link>
          </div>
          <CompletedCoursesList courses={data.completed} />
        </section>
      </div>
    </div>
  );
}
