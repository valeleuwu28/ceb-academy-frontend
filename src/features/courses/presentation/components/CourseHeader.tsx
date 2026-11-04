import { BookOpen, Clock, Award } from "lucide-react"; // Quité CheckCircle2 porque no se usaba
import { Badge } from "@shared/components/Badge";
import { ProgressBar } from "@shared/components/ProgressBar";
import { Button } from "@shared/components/Button";
import { Link } from "react-router-dom";
import { buildRoute } from "@shared/constants/routes";
import { resolveAssetUrl } from "@shared/utils/assetUrl";
import { CourseEnrollButton } from "../components/CourseEnrollButton"; // <-- IMPORTAMOS EL BOTÓN
import type { CourseDetail } from "@core/ports/CourseRepository";
import type { Enrollment } from "@core/domain/entities/Enrollment";
import styles from "./CourseHeader.module.css";

interface CourseHeaderProps {
  course: CourseDetail;
  enrollment?: Enrollment | null;
  onEnrolled?: (enrollment: Enrollment) => void; // <-- NUEVO: Para actualizar el estado
}

export function CourseHeader({
  course,
  enrollment,
  onEnrolled,
}: CourseHeaderProps) {
  const hasImage = Boolean(course.imageUrl);

  // Buscamos la primera lección para el botón de "Continuar"
  const firstLessonId = course.modules?.[0]?.lessons?.[0]?.id;

  return (
    <header className={styles.header}>
      {/* Banner superior con imagen */}
      <div className={styles.banner}>
        {hasImage ? (
          <img
            src={resolveAssetUrl(course.imageUrl)}
            alt={course.title}
            className={styles.bannerImage}
          />
        ) : (
          <div className={styles.bannerFallback}>
            <BookOpen size={64} />
          </div>
        )}
      </div>

      {/* Contenido sobre el banner */}
      <div className={styles.content}>
        <div className={styles.leftInfo}>
          <div className={styles.badges}>
            <Badge variant="default">
              {course.sectionName || "General"} · NIVEL INICIAL
            </Badge>
          </div>

          <h1 className={styles.title}>{course.title}</h1>
          <p className={styles.description}>{course.shortDescription}</p>

          <div className={styles.meta}>
            <span>
              <BookOpen size={16} /> {course.totalModules} módulos
            </span>
            <span>
              <Clock size={16} /> 6 horas
            </span>
            <span>
              <Award size={16} /> Certificado al completar
            </span>
          </div>
        </div>

        <div className={styles.rightAction}>
          {enrollment ? (
            /* SI YA ESTÁ INSCRITO: Mostramos progreso y botón continuar */
            <div className={styles.progressCard}>
              <div className={styles.progressHeader}>
                <span>Tu progreso · {Math.round(enrollment.progressPct)}%</span>
              </div>
              <ProgressBar value={enrollment.progressPct} size="sm" />
              <p className={styles.progressText}>
                {course.modules?.reduce(
                  (acc, mod) => acc + mod.lessons.length,
                  0,
                )}{" "}
                lecciones en total
              </p>

              {firstLessonId && (
                <Link to={buildRoute.lesson(course.id, firstLessonId)}>
                  <Button variant="primary" fullWidth size="lg">
                    Continuar curso
                  </Button>
                </Link>
              )}
              <p className={styles.enrolledText}>
                Ya estás inscrito en este curso
              </p>
            </div>
          ) : (
            /* SI NO ESTÁ INSCRITO: Mostramos el botón de inscribirse */
            <div className={styles.progressCard}>
              <h3 className={styles.enrollTitle}>Comienza tu formación</h3>
              <p
                className={styles.enrolledText}
                style={{ marginBottom: "16px" }}
              >
                Accede a todos los módulos y obtén tu certificado.
              </p>

              <CourseEnrollButton
                course={course}
                enrollment={enrollment ?? null}
                onEnrolled={onEnrolled || (() => {})}
              />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
