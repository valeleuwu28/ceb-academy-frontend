import { Link } from "react-router-dom";
import { buildRoute } from "@shared/constants/routes";
import { resolveAssetUrl } from "@shared/utils/assetUrl";
import type { MyCourse } from "../../application/GetMyCourses";
import styles from "./CourseProgressCard2.module.css";

interface CourseProgressCardProps {
  data: MyCourse;
  variant?: "in-progress" | "completed";
}

export function CourseProgressCard({
  data,
  variant = "in-progress",
}: CourseProgressCardProps) {
  const { course, enrollment } = data;
  const isCompleted = variant === "completed";

  // Extraemos la categoría (si no existe, usamos "FORMACIÓN")
  const category = (course as any).category || "FORMACIÓN";

  return (
    <div className={styles.card}>
      <div className={styles.coverWrapper}>
        {course.imageUrl ? (
          <img
            src={resolveAssetUrl(course.imageUrl)}
            alt={course.title}
            className={styles.coverImage}
            loading="lazy"
          />
        ) : (
          <div className={styles.coverFallback} />
        )}
      </div>

      <div className={styles.content}>
        <span className={styles.category}>{category}</span>

        <h3 className={styles.title}>{course.title}</h3>

        <p className={styles.meta}>
          {course.estimatedDuration && ` · ${course.estimatedDuration}`}
        </p>

        <div className={styles.progressContainer}>
          <div className={styles.progressHeader}>
            <span className={styles.progressLabel}>
              {isCompleted ? "Completado" : "En progreso"}
            </span>
            <span className={styles.progressValue}>
              {Math.round(enrollment.progressPct)}%
            </span>
          </div>
          <div className={styles.progressBarWrapper}>
            <div
              className={styles.progressBarFill}
              style={{ width: `${enrollment.progressPct}%` }}
            />
          </div>
        </div>

        <Link
          to={buildRoute.courseDetail(course.id)}
          className={styles.ctaLink}
        >
          <button className={styles.ctaButton}>
            {isCompleted ? "Repasar curso" : "Continuar curso"}
          </button>
        </Link>
      </div>
    </div>
  );
}
