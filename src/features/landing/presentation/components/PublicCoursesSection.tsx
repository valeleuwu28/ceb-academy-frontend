import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, ArrowRight } from "lucide-react";
import { Button } from "@shared/components/Button";
import { Spinner } from "@shared/components/Spinner";
import { useAuth } from "@shared/hooks/useAuth";
import { ROUTES, buildRoute } from "@shared/constants/routes";
import { courseRepository } from "@shared/repositories";
import { resolveAssetUrl } from "@shared/utils/assetUrl";
import type { Course } from "@core/domain/entities/Course";
import styles from "./PublicCoursesSection.module.css";

export function PublicCoursesSection() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    courseRepository
      .getAvailableCourses()
      .then((result) => {
        if (!cancelled) setCourses(result);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleCourseClick = (courseId: string) => {
    if (isAuthenticated) {
      navigate(buildRoute.courseDetail(courseId));
    } else {
      navigate(ROUTES.LOGIN);
    }
  };

  const handleSeeAll = () => {
    navigate(isAuthenticated ? ROUTES.COURSES : ROUTES.LOGIN);
  };

  return (
    <section id="cursos" className={styles.section}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.headerText}>
            <span className={styles.kicker}>Un camino para cada momento</span>
            <h2 className={styles.title}>Encuentra tu próximo paso</h2>
            <p className={styles.subtitle}>
              Contenidos cercanos y prácticos para profundizar tu fe y ponerla
              en acción.
            </p>
          </div>
          <div className={styles.headerAction}>
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight size={18} />}
              className={styles.primaryCta}
              onClick={handleSeeAll}
            >
              Ver todos los cursos
            </Button>
          </div>
        </header>

        {isLoading ? (
          <div className={styles.loadingWrapper}>
            <Spinner size="lg" label="Cargando cursos..." />
          </div>
        ) : (
          <div className={styles.grid}>
            {courses.map((course) => {
              const hasImage = Boolean(course.imageUrl);

              return (
                <div
                  key={course.id}
                  className={styles.card}
                  onClick={() => handleCourseClick(course.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleCourseClick(course.id);
                    }
                  }}
                >
                  <div className={styles.cardInner}>
                    {/* FRENTE: imagen + título */}
                    <div className={`${styles.cardFace} ${styles.cardFront}`}>
                      <div className={styles.cover}>
                        {hasImage ? (
                          <img
                            src={resolveAssetUrl(course.imageUrl)}
                            alt={course.title}
                            className={styles.coverImage}
                            loading="lazy"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = "none";
                            }}
                          />
                        ) : (
                          <BookOpen size={40} />
                        )}
                      </div>
                      <h3 className={styles.cardTitle}>{course.title}</h3>
                    </div>

                    {/* REVERSO: descripción + módulos */}
                    <div className={`${styles.cardFace} ${styles.cardBack}`}>
                      <h3 className={styles.cardBackTitle}>{course.title}</h3>
                      <p className={styles.cardDescription}>
                        {course.shortDescription}
                      </p>
                      <div className={styles.cardMeta}>
                        <span className={styles.metaItem}>
                          <BookOpen size={14} />
                          {course.totalModules} módulos
                        </span>
                      </div>
                      <span className={styles.cardLink}>
                        Ver curso <ArrowRight size={16} />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
