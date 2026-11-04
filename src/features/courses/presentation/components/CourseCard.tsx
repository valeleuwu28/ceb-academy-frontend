import { Link } from "react-router-dom";
import { buildRoute } from "@shared/constants/routes";
import { resolveAssetUrl } from "@shared/utils/assetUrl";
import type { Course } from "@core/domain/entities/Course";
import styles from "./CourseCard.module.css";

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const hasImage = Boolean(course.imageUrl);

  // Asumimos que el course tiene una sección asignada, si no, usamos un fallback
  const category =
    (course as any).section?.name || (course as any).category || "FORMACIÓN";

  // Cálculo de lecciones (ajústalo a tu modelo de datos si es distinto)
  const totalLessons = course.modules?.reduce(
    (acc: any, mod: { lessons: string | any[] }) => acc + mod.lessons.length,
    0,
  );

  return (
    <div className={styles.card}>
      <Link
        to={buildRoute.courseDetail(course.id)}
        className={styles.imageLink}
      >
        <div className={styles.coverWrapper}>
          {hasImage ? (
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
      </Link>

      <div className={styles.content}>
        <span className={styles.category}>{category}</span>

        <Link
          to={buildRoute.courseDetail(course.id)}
          className={styles.titleLink}
        >
          <h3 className={styles.title}>{course.title}</h3>
        </Link>

        <p className={styles.meta}>
          {course.totalModules} módulos · {totalLessons} lecciones
          {course.estimatedDuration && ` · ${course.estimatedDuration}`}
        </p>

        <Link
          to={buildRoute.courseDetail(course.id)}
          className={styles.ctaLink}
        >
          <button className={styles.ctaButton}>Ver curso</button>
        </Link>
      </div>
    </div>
  );
}
