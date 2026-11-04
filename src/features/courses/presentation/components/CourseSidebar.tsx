import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ChevronDown,
  ChevronRight,
  PlayCircle,
  Lock,
  CheckCircle2,
  ClipboardList,
} from "lucide-react";
import { buildRoute } from "@shared/constants/routes";
import { cn } from "@shared/utils/cn";
import type { CourseDetail } from "@core/ports/CourseRepository";
import type { Enrollment } from "@core/domain/entities/Enrollment";
import type { ModuleProgress } from "@core/domain/entities/ModuleProgress";
import styles from "./CourseSidebar.module.css";

interface CourseSidebarProps {
  course: CourseDetail;
  enrollment: Enrollment | null;
  moduleProgress: ModuleProgress[];
  completedLessonIds: Set<string>;
}

export function CourseSidebar({
  course,
  enrollment,
  moduleProgress,
  completedLessonIds,
}: CourseSidebarProps) {
  const { lessonId: currentLessonId } = useParams<{ lessonId: string }>();
  const modules = course.modules || [];

  const [openModules, setOpenModules] = useState<Record<string, boolean>>(
    () => {
      const initial: Record<string, boolean> = {};
      modules.forEach((m, i) => {
        initial[m.id] = i === 0;
      });
      return initial;
    },
  );

  if (!enrollment) return null;

  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <h2 className={styles.title}>Contenido del curso</h2>
        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ width: `${enrollment.progressPct}%` }}
          />
        </div>
        <p className={styles.progressText}>
          {Math.round(enrollment.progressPct)}% completado
        </p>
      </div>

      <div className={styles.modulesList}>
        {modules.map((mod, index) => {
          const progress = moduleProgress.find((p) => p.moduleId === mod.id);
          const isCompleted = progress?.completed;
          const prevModuleId = index > 0 ? modules[index - 1].id : null;
          const isLocked = prevModuleId
            ? !moduleProgress.find((p) => p.moduleId === prevModuleId)
                ?.completed
            : false;
          const isOpen = openModules[mod.id];

          return (
            <div key={mod.id} className={styles.moduleWrapper}>
              <button
                type="button"
                className={cn(
                  styles.moduleHeader,
                  isLocked && styles.moduleLocked,
                )}
                onClick={() =>
                  !isLocked &&
                  setOpenModules((prev) => ({
                    ...prev,
                    [mod.id]: !prev[mod.id],
                  }))
                }
              >
                <span className={styles.moduleIcon}>
                  {isOpen ? (
                    <ChevronDown size={16} />
                  ) : (
                    <ChevronRight size={16} />
                  )}
                </span>
                <span className={styles.moduleTitle}>
                  Módulo {index + 1}: {mod.title}
                </span>
                {isCompleted && (
                  <CheckCircle2 size={16} className={styles.iconSuccess} />
                )}
                {isLocked && <Lock size={16} className={styles.iconLocked} />}
              </button>

              {isOpen && !isLocked && (
                <ul className={styles.lessonsList}>
                  {mod.lessons.map((lesson) => {
                    const isLessonCompleted = completedLessonIds.has(lesson.id);
                    const isActive = currentLessonId === lesson.id;
                    return (
                      <li key={lesson.id}>
                        <Link
                          to={buildRoute.lesson(course.id, lesson.id)}
                          className={cn(
                            styles.lessonItem,
                            isActive && styles.lessonActive,
                          )}
                        >
                          <span className={styles.lessonIcon}>
                            {isLessonCompleted ? (
                              <CheckCircle2
                                size={16}
                                className={styles.iconSuccess}
                              />
                            ) : (
                              <PlayCircle
                                size={16}
                                className={
                                  isActive
                                    ? styles.iconActive
                                    : styles.iconMuted
                                }
                              />
                            )}
                          </span>
                          <span className={styles.lessonTitle}>
                            {lesson.title}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                  {mod.quiz && (
                    <li>
                      <Link
                        to={buildRoute.moduleQuiz(course.id, mod.id)}
                        className={styles.lessonItem}
                      >
                        <span className={styles.lessonIcon}>
                          <ClipboardList
                            size={16}
                            className={styles.iconWarning}
                          />
                        </span>
                        <span className={styles.lessonTitle}>
                          Evaluación del módulo
                        </span>
                      </Link>
                    </li>
                  )}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
