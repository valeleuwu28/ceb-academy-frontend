import { Clock, BookOpen } from "lucide-react";
import { Badge } from "@shared/components/Badge";
import type { Lesson } from "@core/domain/entities/Lesson";
import styles from "./LessonHeader.module.css";
import { Logo } from "@/shared/components/Logo/Logo";

interface LessonHeaderProps {
  lesson: Lesson;
  moduleTitle?: string;
  moduleIndex?: number;
  lessonIndex?: number;
  totalLessons?: number;
}

export function LessonHeader({
  lesson,
  moduleTitle,
  moduleIndex,
  lessonIndex,
  totalLessons,
}: LessonHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.meta}>
        {moduleTitle && moduleIndex !== undefined && (
          <Badge variant="info">
            Módulo {moduleIndex + 1} · {moduleTitle}
          </Badge>
        )}
        {lessonIndex !== undefined && totalLessons !== undefined && (
          <span className={styles.counter}>
            Lección {lessonIndex + 1} de {totalLessons}
          </span>
        )}
      </div>

      <h1 className={styles.title}>{lesson.title}</h1>

      {lesson.description && (
        <p className={styles.description}>{lesson.description}</p>
      )}

      <div className={styles.metaRow}>
        {lesson.estimatedMinutes && (
          <span className={styles.metaItem}>
            <Clock size={14} />
            {lesson.estimatedMinutes} min
          </span>
        )}
        <span className={styles.metaItem}>
          <Logo size="md" />
          {lesson.contents.length} bloques de contenido
        </span>
      </div>
    </header>
  );
}
