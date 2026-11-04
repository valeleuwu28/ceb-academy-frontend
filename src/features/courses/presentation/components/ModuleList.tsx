import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  PlayCircle,
  Lock,
  BookOpen,
} from "lucide-react";
import { cn } from "@shared/utils/cn";
import { buildRoute } from "@shared/constants/routes";
import type { Module } from "@core/domain/entities/Module";
import type { ModuleProgress } from "@core/domain/entities/ModuleProgress";
import styles from "./ModuleAccordion.module.css"; // Asegúrate de tener este CSS

export type ModuleStatus = "locked" | "current" | "completed";

interface ModuleAccordionProps {
  module: Module;
  courseId: string;
  index: number;
  status: ModuleStatus;
  progress: ModuleProgress | null;
  completedLessonIds: Set<string>;
  defaultOpen?: boolean;
}

export function ModuleAccordion({
  module,
  courseId,
  index,
  status,
  progress,
  completedLessonIds,
  defaultOpen = false,
}: ModuleAccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const isLocked = status === "locked";
  const isCompleted = status === "completed";

  return (
    <div
      className={cn(
        styles.card,
        isLocked && styles.cardLocked,
        isOpen && styles.cardOpen,
      )}
    >
      <button
        type="button"
        className={styles.header}
        onClick={() => !isLocked && setIsOpen(!isOpen)}
      >
        <div className={styles.iconBox}>
          {isLocked ? (
            <Lock size={20} className={styles.iconLocked} />
          ) : isCompleted ? (
            <CheckCircle2 size={20} className={styles.iconSuccess} />
          ) : (
            <BookOpen size={20} className={styles.iconPrimary} />
          )}
        </div>

        <div className={styles.titleBox}>
          <h3 className={styles.title}>
            {index + 1}. {module.title}
          </h3>
          <p className={styles.subtitle}>
            {isCompleted
              ? "Completado"
              : isLocked
                ? "Bloqueado · Aprueba el módulo anterior"
                : "En progreso"}
            {" · "}
            {module.lessons.length} lecciones
          </p>
        </div>

        <div className={styles.chevron}>
          {isOpen ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
        </div>
      </button>

      {isOpen && !isLocked && (
        <div className={styles.content}>
          <ul className={styles.lessonsList}>
            {module.lessons.map((lesson) => {
              const isLessonCompleted = completedLessonIds.has(lesson.id);
              return (
                <li key={lesson.id}>
                  <Link
                    to={buildRoute.lesson(courseId, lesson.id)}
                    className={styles.lessonItem}
                  >
                    <span className={styles.lessonIcon}>
                      {isLessonCompleted ? (
                        <CheckCircle2
                          size={18}
                          className={styles.iconSuccess}
                        />
                      ) : (
                        <PlayCircle size={18} className={styles.iconMuted} />
                      )}
                    </span>
                    <div className={styles.lessonInfo}>
                      <span className={styles.lessonTitle}>{lesson.title}</span>
                      <span className={styles.lessonMeta}>
                        {lesson.estimatedMinutes} min
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
            {module.quiz && (
              <li>
                <Link
                  to={buildRoute.moduleQuiz(courseId, module.id)}
                  className={styles.lessonItem}
                >
                  <span className={styles.lessonIcon}>
                    <CheckCircle2 size={18} className={styles.iconMuted} />
                  </span>
                  <div className={styles.lessonInfo}>
                    <span className={styles.lessonTitle}>
                      Evaluación del módulo
                    </span>
                    <span className={styles.lessonMeta}>
                      Nota mínima requerida
                    </span>
                  </div>
                </Link>
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
