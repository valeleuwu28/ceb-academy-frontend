import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@shared/components/Button";
import { buildRoute } from "@shared/constants/routes";
import styles from "./LessonNavigation.module.css";

interface LessonNavigationProps {
  courseId: string;
  previousLessonId: string | null;
  nextLessonId: string | null;
}

export function LessonNavigation({
  courseId,
  previousLessonId,
  nextLessonId,
}: LessonNavigationProps) {
  return (
    <nav className={styles.nav}>
      <div className={styles.left}>
        {previousLessonId ? (
          <Link to={buildRoute.lesson(courseId, previousLessonId)}>
            <Button variant="outline" leftIcon={<ChevronLeft size={16} />}>
              Anterior
            </Button>
          </Link>
        ) : (
          <span />
        )}
      </div>

      <div className={styles.right}>
        {nextLessonId ? (
          <Link to={buildRoute.lesson(courseId, nextLessonId)}>
            <Button variant="primary" rightIcon={<ChevronRight size={16} />}>
              Siguiente
            </Button>
          </Link>
        ) : (
          <Link to={buildRoute.courseDetail(courseId)}>
            <Button variant="primary">Volver al curso</Button>
          </Link>
        )}
      </div>
    </nav>
  );
}
