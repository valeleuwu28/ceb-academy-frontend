import { useEffect, useState } from "react";
import {
  Users,
  BookOpen,
  Award,
  CheckCircle,
  TrendingUp,
  Clock,
} from "lucide-react";
import { Card } from "@shared/components/Card";
import { Spinner } from "@shared/components/Spinner";
import { apiAdminRepository } from "../../infrastructure/ApiAdminRepository";
import type { AdminStats } from "@core/ports/AdminRepository";
import { Link } from "react-router-dom";
import { ROUTES } from "@shared/constants/routes";
import styles from "./AdminDashboardPage.module.css";

export function AdminDashboardPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    apiAdminRepository
      .getStats()
      .then(setStats)
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading || !stats)
    return (
      <div className={styles.loading}>
        <Spinner size="lg" />
      </div>
    );

  const maxEnrollments = Math.max(
    ...stats.monthlyEnrollments.map((m) => m.count),
    1,
  );

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.kicker}>ADMINISTRACIÓN / RESUMEN</p>
          <h1 className={styles.title}>Formación que sigue creciendo</h1>
          <p className={styles.subtitle}>
            Una mirada al aprendizaje de nuestra comunidad.
          </p>
        </div>
        <div className={styles.dateBadge}>Octubre de 2026</div>
      </header>

      {/* Fila 1: Tarjetas de Métricas */}
      <div className={styles.statsGrid}>
        <Card padding="md" className={styles.statCard}>
          <div className={styles.statHeader}>
            <Users size={18} /> Usuarios registrados
          </div>
          <h2 className={styles.statValue}>{stats.totalUsers}</h2>
          <p className={styles.statSub}>+96 este mes</p>
        </Card>
        <Card padding="md" className={styles.statCard}>
          <div className={styles.statHeader}>
            <TrendingUp size={18} /> Estudiantes activos
          </div>
          <h2 className={styles.statValue}>{stats.totalStudents}</h2>
          <p className={styles.statSub}>En los últimos 30 días</p>
        </Card>
        <Card padding="md" className={styles.statCard}>
          <div className={styles.statHeader}>
            <BookOpen size={18} /> Cursos
          </div>
          <h2 className={styles.statValue}>{stats.totalCourses}</h2>
          <p className={styles.statSub}>
            {stats.publishedCourses} publicados · {stats.draftCourses}{" "}
            borradores
          </p>
        </Card>
        <Card padding="md" className={styles.statCard}>
          <div className={styles.statHeader}>
            <CheckCircle size={18} /> Finalización de cursos
          </div>
          <h2 className={styles.statValue}>{stats.completionRate}%</h2>
          <p className={styles.statSub}>Tasa de éxito general</p>
        </Card>
        <Card padding="md" className={styles.statCard}>
          <div className={styles.statHeader}>
            <Award size={18} /> Certificados emitidos
          </div>
          <h2 className={styles.statValue}>{stats.certificatesIssued}</h2>
          <p className={styles.statSub}>En todas tus secciones</p>
        </Card>
        <Card padding="md" className={styles.statCard}>
          <div className={styles.statHeader}>
            <CheckCircle size={18} /> Quizzes aprobados
          </div>
          <h2 className={styles.statValue}>{stats.quizzesPassedRate}%</h2>
          <p className={styles.statSub}>Nota mínima de referencia: 60%</p>
        </Card>
      </div>

      {/* Fila 2: Gráfico y Tarjeta de Borrador */}
      <div className={styles.middleGrid}>
        <Card padding="lg" className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <div>
              <h3 className={styles.cardTitle}>Inscripciones por mes</h3>
              <p className={styles.cardSubtitle}>
                El interés por la formación mantiene su crecimiento.
              </p>
            </div>
            <span className={styles.pill}>Últimos 6 meses</span>
          </div>

          <div className={styles.chartArea}>
            {stats.monthlyEnrollments.map((data, i) => {
              const height = `${(data.count / maxEnrollments) * 100}%`;
              const isLast = i === stats.monthlyEnrollments.length - 1;
              return (
                <div key={i} className={styles.barWrapper}>
                  <span className={styles.barValue}>{data.count}</span>
                  <div
                    className={styles.bar}
                    style={{
                      height,
                      backgroundColor: isLast
                        ? "var(--color-primary)"
                        : "var(--color-primary-light)",
                    }}
                  />
                  <span className={styles.barLabel}>{data.month}</span>
                </div>
              );
            })}
          </div>
        </Card>

        <Card padding="lg" className={styles.draftCard}>
          <h3 className={styles.draftTitle}>Un curso por compartir</h3>
          {stats.latestDraft ? (
            <>
              <span className={styles.draftPill}>1 curso en borrador</span>
              <p className={styles.draftText}>
                «{stats.latestDraft.title}» está en preparación. Revisa sus
                contenidos antes de publicarlo.
              </p>
              <Link to={`/admin/courses/${stats.latestDraft.id}/edit`}>
                <button className={styles.draftBtn}>Revisar borrador</button>
              </Link>
              <p className={styles.draftFooter}>
                Última edición - {stats.latestDraft.updatedAt}
              </p>
            </>
          ) : (
            <p className={styles.draftText}>No tienes borradores pendientes.</p>
          )}
        </Card>
      </div>

      {/* Fila 3: Tabla de Actividad */}
      <Card padding="lg" className={styles.tableCard}>
        <h3 className={styles.cardTitle} style={{ marginBottom: "1.5rem" }}>
          Actividad reciente
        </h3>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ESTUDIANTE</th>
              <th>ACTIVIDAD</th>
              <th>CURSO</th>
              <th>FECHA</th>
            </tr>
          </thead>
          <tbody>
            {stats.recentActivity.map((act) => (
              <tr key={act.id}>
                <td className={styles.tdStudent}>{act.student}</td>
                <td>{act.action}</td>
                <td className={styles.tdCourse}>{act.course}</td>
                <td className={styles.tdDate}>{act.date}</td>
              </tr>
            ))}
            {stats.recentActivity.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  style={{ textAlign: "center", padding: "2rem" }}
                >
                  No hay actividad reciente
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </Card>

      {/* Fila 4: Stats por sección (Extra que pediste) */}
      {stats.sectionStats.length > 0 && (
        <div
          style={{
            display: "flex",
            gap: "1rem",
            flexWrap: "wrap",
            marginTop: "1rem",
          }}
        >
          {stats.sectionStats.map((sec, i) => (
            <Card
              key={i}
              padding="sm"
              className={styles.statCard}
              style={{ flex: 1, minWidth: "200px" }}
            >
              <p className={styles.statSub} style={{ margin: 0 }}>
                {sec.name}
              </p>
              <h3 className={styles.statValue} style={{ fontSize: "1.5rem" }}>
                {sec.count} cursos
              </h3>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
