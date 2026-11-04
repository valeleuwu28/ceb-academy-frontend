import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  Circle,
  Lock,
  ClipboardList,
} from "lucide-react";
import { Badge } from "@shared/components/Badge";
import { buildRoute } from "@shared/constants/routes";
import type { Module } from "@core/domain/entities/Module";
import type { ModuleProgress } from "@core/domain/entities/ModuleProgress";
import styles from "./ModuleAccordion.module.css";
import { cn } from "@shared/utils/cn";

export type ModuleStatus = "locked" | "current" | "completed";
type LessonStatus = "completed" | "current" | "locked";
type QuizStatus = "locked" | "available" | "passed";

interface ModuleAccordionProps {
  module: Module;
  courseId: string;
  index: number;
  status: ModuleStatus;
  progress: ModuleProgress | null;
  completedLessonIds: Set<string>;
  defaultOpen?: boolean;
}
function getLessonStatus(
  lessonId: string,
  moduleStatus: ModuleStatus,
  completedLessonIds: Set<string>,
  isFirstIncomplete: boolean,
): LessonStatus {
  if (completedLessonIds.has(lessonId)) return "completed";
  if (moduleStatus === "locked") return "locked";
  if (isFirstIncomplete) return "current";
  return "locked";
}

function getQuizStatus(
  moduleStatus: ModuleStatus,
  progress: ModuleProgress | null,
): QuizStatus {
  if (moduleStatus === "locked") return "locked";
  if (progress?.completed) return "passed";
  return "available";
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

  const quizStatus = getQuizStatus(status, progress);
  const isModuleLocked = status === "locked";
  const firstIncompleteIndex = module.lessons.findIndex(
    (l) => !completedLessonIds.has(l.id),
  );
  const getLessonStatusForIndex = (i: number): LessonStatus => {
    const lesson = module.lessons[i];
    if (completedLessonIds.has(lesson.id)) return "completed";
    if (isModuleLocked) return "locked";
    if (i === firstIncompleteIndex) return "current";
    return "locked";
  };

  return (
    <div className={cn(styles.wrapper, isModuleLocked && styles.wrapperLocked)}>
      <button
        type="button"
        className={styles.header}
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        disabled={isModuleLocked && module.lessons.length === 0}
      >
        <span className={styles.chevron}>
          {isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
        </span>

        <span className={styles.moduleInfo}>
          <span className={styles.moduleNumber}>Módulo {index + 1}</span>
          <span className={styles.moduleTitle}>{module.title}</span>
        </span>

        {status === "completed" && (
          <Badge variant="success">
            <CheckCircle2 size={12} /> Completado
          </Badge>
        )}
        {status === "current" && <Badge variant="info">En curso</Badge>}
        {status === "locked" && (
          <Badge variant="default">
            <Lock size={12} /> Bloqueado
          </Badge>
        )}
      </button>

      {isOpen && !isModuleLocked && (
        <ul className={styles.lessons}>
          {module.lessons.map((lesson, i) => {
            const lessonStatus = getLessonStatusForIndex(i);
            const isLocked = lessonStatus === "locked";

            const content = (
              <>
                <span className={styles.lessonIcon}>
                  {lessonStatus === "completed" && (
                    <CheckCircle2 size={18} className={styles.iconSuccess} />
                  )}
                  {lessonStatus === "current" && (
                    <Circle size={18} className={styles.iconCurrent} />
                  )}
                  {lessonStatus === "locked" && (
                    <Lock size={16} className={styles.iconLocked} />
                  )}
                </span>
                <span
                  className={cn(
                    styles.lessonTitle,
                    isLocked && styles.lessonTitleLocked,
                  )}
                >
                  {lesson.title}
                </span>
                {lesson.estimatedMinutes && (
                  <span className={styles.lessonMinutes}>
                    {lesson.estimatedMinutes} min
                  </span>
                )}
              </>
            );

            return (
              <li key={lesson.id} className={styles.lessonItem}>
                {isLocked ? (
                  <div className={styles.lessonRow}>{content}</div>
                ) : (
                  <Link
                    to={buildRoute.lesson(courseId, lesson.id)}
                    className={cn(styles.lessonRow, styles.lessonLink)}
                  >
                    {content}
                  </Link>
                )}
              </li>
            );
          })}

          {/* Fila del QUIZ del módulo */}
          {module.quiz && (
            <li className={cn(styles.lessonItem, styles.quizItem)}>
              {quizStatus === "locked" ? (
                <div className={styles.lessonRow}>
                  <span className={styles.lessonIcon}>
                    <Lock size={16} className={styles.iconLocked} />
                  </span>
                  <span
                    className={cn(styles.lessonTitle, styles.lessonTitleLocked)}
                  >
                    Evaluación del módulo
                  </span>
                  <span className={styles.lessonMinutes}>Bloqueada</span>
                </div>
              ) : (
                <Link
                  to={buildRoute.moduleQuiz(courseId, module.id)}
                  className={cn(
                    styles.lessonRow,
                    styles.lessonLink,
                    styles.quizRow,
                  )}
                >
                  <span className={styles.lessonIcon}>
                    {quizStatus === "passed" ? (
                      <CheckCircle2 size={18} className={styles.iconSuccess} />
                    ) : (
                      <ClipboardList size={18} className={styles.iconQuiz} />
                    )}
                  </span>
                  <span className={styles.lessonTitle}>
                    Evaluación del módulo
                  </span>
                  {quizStatus === "passed" && progress?.bestScore != null ? (
                    <span className={styles.quizScore}>
                      {progress.bestScore}%
                    </span>
                  ) : (
                    <span className={styles.quizCta}>Realizar →</span>
                  )}
                </Link>
              )}
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
