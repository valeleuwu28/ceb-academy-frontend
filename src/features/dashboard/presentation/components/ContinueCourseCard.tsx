import { Link } from "react-router-dom";
import { buildRoute } from "@shared/constants/routes";
import { resolveAssetUrl } from "@shared/utils/assetUrl";
import type { DashboardCourse } from "../../application/GetDashboardData";
import styles from "./ContinueCourseCard.module.css";

interface ContinueCourseCardProps {
  data: DashboardCourse;
}

export function ContinueCourseCard({ data }: ContinueCourseCardProps) {
  const { course, enrollment } = data;

  return (
    <div className={styles.card}>
      <div className={styles.content}>
        <span className={styles.kicker}>Continuar curso</span>

        <h2 className={styles.title}>{course.title}</h2>

        <div className={styles.progressSection}>
          <div className={styles.progressBarWrapper}>
            <div
              className={styles.progressBarFill}
              style={{ width: `${enrollment.progressPct}%` }}
            />
          </div>
          <span className={styles.progressText}>
            {Math.round(enrollment.progressPct)}%
          </span>
        </div>

        <Link to={buildRoute.courseDetail(course.id)} className={styles.cta}>
          Retomar lección
        </Link>
      </div>

      <div className={styles.imageWrapper}>
        {course.imageUrl ? (
          <img
            src={resolveAssetUrl(course.imageUrl)}
            alt={course.title}
            className={styles.image}
            loading="lazy"
          />
        ) : (
          <div className={styles.imageFallback} />
        )}
      </div>
    </div>
  );
}
