import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, BookOpen } from "lucide-react";
import { buildRoute } from "@shared/constants/routes";
import { resolveAssetUrl } from "@shared/utils/assetUrl";
import type { DashboardCourse } from "../../application/GetDashboardData";
import styles from "./CourseProgressCard.module.css";

interface CourseProgressCardProps {
  data: DashboardCourse;
  variant?: "in-progress" | "completed";
}

export function CourseProgressCard({
  data,
  variant = "in-progress",
}: CourseProgressCardProps) {
  const { course, enrollment } = data;
  const isCompleted = variant === "completed";
  const hasImage = Boolean(course.imageUrl);

  return (
    <Link to={buildRoute.courseDetail(course.id)} className={styles.rowLink}>
      <div className={styles.thumbnailWrapper}>
        {hasImage ? (
          <img
            src={resolveAssetUrl(course.imageUrl)}
            alt={course.title}
            className={styles.thumbnail}
            loading="lazy"
          />
        ) : (
          <div className={styles.thumbnailFallback}>
            <BookOpen size={24} />
          </div>
        )}
      </div>

      <div className={styles.info}>
        <h3 className={styles.title}>{course.title}</h3>
        <p className={styles.subtitle}>
          {isCompleted
            ? "Completado · Certificado disponible"
            : `${Math.round(enrollment.progressPct)}% completado`}
        </p>
      </div>

      <div className={styles.actionIcon}>
        {isCompleted ? <CheckCircle size={22} /> : <ArrowRight size={22} />}
      </div>
    </Link>
  );
}
