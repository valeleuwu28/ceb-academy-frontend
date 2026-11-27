import { useEffect, useState } from "react";
import { useParams, Navigate, Link, useNavigate } from "react-router-dom";
import { CheckCircle2, ClipboardList } from "lucide-react";
import { Spinner } from "@shared/components/Spinner";
import { Button } from "@shared/components/Button";
import { ROUTES, buildRoute } from "@shared/constants/routes";
import { LessonHeader } from "../components/LessonHeader";
import { LessonContentRenderer } from "../components/LessonContentRenderer";
import { LessonNavigation } from "../components/LessonNavigation";
import {
  lessonRepository,
  progressRepository,
  courseRepository,
} from "@shared/repositories";
import type { LessonWithContext } from "@core/ports/LessonRepository";
import { CourseSidebar } from "@features/courses/presentation/components/CourseSidebar";
import type { CourseDetail } from "@core/ports/CourseRepository";
import type { Enrollment } from "@core/domain/entities/Enrollment";
import type { ModuleProgress } from "@core/domain/entities/ModuleProgress";
import styles from "./LessonPage.module.css";

export function LessonPage() {
  const { courseId, lessonId } = useParams<{
    courseId: string;
    lessonId: string;
  }>();
  const navigate = useNavigate();

  const [data, setData] = useState<LessonWithContext | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isMarking, setIsMarking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [moduleQuizId, setModuleQuizId] = useState<string | null>(null);
  const [isLastLesson, setIsLastLesson] = useState(false);

  // Estados para el Sidebar
  const [course, setCourse] = useState<CourseDetail | null>(null);
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null);
  const [moduleProgress, setModuleProgress] = useState<ModuleProgress[]>([]);
  const [completedLessonIds, setCompletedLessonIds] = useState<Set<string>>(
    new Set(),
  );

  useEffect(() => {
    if (!lessonId || !courseId) return;
    let cancelled = false;
    setIsLoading(true);
    setIsCompleted(false);
    setError(null);
    setIsLastLesson(false);
    setModuleQuizId(null);

    Promise.all([
      lessonRepository.getLessonById(lessonId),
      progressRepository.isLessonCompleted(courseId, lessonId),
      courseRepository.getCourseById(courseId),
      progressRepository.getEnrollment(courseId),
      progressRepository.getModuleProgressByCourse(courseId),
      progressRepository.getLessonProgressByCourse(courseId),
    ])
      .then(([lessonCtx, completed, courseData, enr, modProg, lessProg]) => {
        if (cancelled) return;

        setData(lessonCtx);
        setIsCompleted(completed);

        // Seteamos los datos del Sidebar
        if (courseData) setCourse(courseData);
        setEnrollment(enr);
        setModuleProgress(modProg);
        setCompletedLessonIds(
          new Set(lessProg.filter((l) => l.completed).map((l) => l.lessonId)),
        );

        // Detectar si es la última lección
        if (lessonCtx && courseData?.modules) {
          const mod = courseData.modules.find(
            (m) => m.id === lessonCtx.moduleId,
          );
          if (mod) {
            const lastLesson = mod.lessons[mod.lessons.length - 1];
            setIsLastLesson(lastLesson?.id === lessonCtx.id);
            setModuleQuizId(mod.quiz?.id ?? null);
          }
        }
      })
      .catch((err) => {
        if (cancelled) return;
        console.error("[LessonPage] Error:", err);
        setError(err instanceof Error ? err.message : "Error desconocido");
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [lessonId, courseId]);

  const handleMarkComplete = async () => {
    if (!lessonId) return;
    setIsMarking(true);
    try {
      await progressRepository.markLessonComplete(lessonId);
      setIsCompleted(true);
    } catch (err) {
      console.error("[LessonPage.markComplete] Error:", err);
    } finally {
      setIsMarking(false);
    }
  };

  const handleGoToQuiz = () => {
    if (!moduleQuizId || !courseId || !data) return;
    navigate(buildRoute.moduleQuiz(courseId, data.moduleId));
  };

  if (isLoading) {
    return (
      <div className={styles.loadingWrapper}>
        <Spinner size="lg" label="Cargando lección..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.loadingWrapper}>
        <p style={{ color: "var(--color-danger)" }}>Error: {error}</p>
        <Link to={buildRoute.courseDetail(courseId ?? "")}>
          ← Volver al curso
        </Link>
      </div>
    );
  }

  if (!data || !courseId) {
    return <Navigate to={ROUTES.MY_COURSES} replace />;
  }

  const lessonIndex = data.order - 1;
  const totalLessons = data.totalLessonsInModule;

  // ... (tus imports y lógica de estados se mantienen igual)

  return (
    // 1. Usamos el nuevo pageLayout
    <div className={styles.pageLayout}>
      {/* 2. EL SIDEBAR AHORA VA PRIMERO (Izquierda) */}
      {course && enrollment && (
        <div className={styles.sidebarWrapper}>
          <CourseSidebar
            course={course}
            enrollment={enrollment}
            moduleProgress={moduleProgress}
            completedLessonIds={completedLessonIds}
          />
        </div>
      )}

      {/* 3. EL CONTENIDO DE LA LECCIÓN VA SEGUNDO (Derecha) */}
      <div className={styles.mainContent}>
        <div className={styles.breadcrumb}>
          <Link to={buildRoute.courseDetail(courseId)}>← Volver al curso</Link>
        </div>

        <LessonHeader
          lesson={data}
          moduleTitle={data.moduleTitle}
          moduleIndex={data.moduleOrderNumber - 1}
          lessonIndex={lessonIndex}
          totalLessons={totalLessons}
        />

        <div className={styles.content}>
          {data.contents.length === 0 ? (
            <p style={{ color: "var(--color-text-muted)" }}>
              Esta lección aún no tiene contenido publicado.
            </p>
          ) : (
            <LessonContentRenderer contents={data.contents} />
          )}
        </div>

        <div className={styles.completeSection}>
          {isCompleted ? (
            <div className={styles.completedBadge}>
              <CheckCircle2 size={20} />
              <span>Lección completada</span>
            </div>
          ) : (
            <Button
              variant="primary"
              size="lg"
              leftIcon={<CheckCircle2 size={18} />}
              onClick={handleMarkComplete}
              isLoading={isMarking}
            >
              {isMarking ? "Guardando..." : "Marcar como completada"}
            </Button>
          )}
        </div>

        {isLastLesson && moduleQuizId ? (
          <div className={styles.quizNavigation}>
            {data.previousLessonId ? (
              <Link to={buildRoute.lesson(courseId, data.previousLessonId)}>
                <Button variant="outline">← Anterior</Button>
              </Link>
            ) : (
              <span />
            )}
            <Button
              variant="primary"
              size="lg"
              leftIcon={<ClipboardList size={18} />}
              onClick={handleGoToQuiz}
            >
              Ir al quiz del módulo →
            </Button>
          </div>
        ) : (
          <LessonNavigation
            courseId={courseId}
            previousLessonId={data.previousLessonId}
            nextLessonId={data.nextLessonId}
          />
        )}
      </div>
    </div>
  );
}
