import { useEffect, useState } from "react";
import { useParams, Navigate, useLocation, Link } from "react-router-dom";
import { Check, Clock, BookOpen, Award, Heart } from "lucide-react";
import { Spinner } from "@shared/components/Spinner";
import { Button } from "@shared/components/Button";
import { CourseHeader } from "../components/CourseHeader";
import { CourseSidebar } from "../components/CourseSidebar";
import { CourseEnrollButton } from "../components/CourseEnrollButton";
import { useAuth } from "@shared/hooks/useAuth";
import { ROUTES } from "@shared/constants/routes";
import type { CourseDetail } from "@core/ports/CourseRepository";
import type { Enrollment } from "@core/domain/entities/Enrollment";
import type { ModuleProgress } from "@core/domain/entities/ModuleProgress";
import { courseRepository, progressRepository } from "@shared/repositories";
import styles from "./CourseDetailPage.module.css";
import { Course } from "@/core/domain/entities/Course";
import { Module } from "@/core/domain/entities/Module";
import { ModuleAccordion } from "../components/ModuleAccordion";
export interface CourseDetails extends Course {
  modules: Module[];
  sectionName?: string; // <-- Asegúrate de tener esto
}
export interface CourseRepository {
  getAvailableCourses(): Promise<Course[]>;
  getCourseById(idOrSlug: string): Promise<CourseDetail | null>;
  getMyCourses(userId: string): Promise<Course[]>;
}
export function CourseDetailPage() {
  const { courseId } = useParams<{ courseId: string }>();
  const location = useLocation();
  const { user } = useAuth();

  const [course, setCourse] = useState<CourseDetail | null>(null);
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null);
  const [moduleProgress, setModuleProgress] = useState<ModuleProgress[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [completedLessonIds, setCompletedLessonIds] = useState<Set<string>>(
    new Set(),
  );

  useEffect(() => {
    if (!courseId || !user) return;
    let cancelled = false;
    setIsLoading(true);

    Promise.all([
      courseRepository.getCourseById(courseId),
      progressRepository.getEnrollment(courseId),
      progressRepository.getModuleProgressByCourse(courseId),
      progressRepository.getLessonProgressByCourse(courseId),
    ])
      .then(([c, e, mp, lp]) => {
        if (cancelled) return;
        setCourse(c);
        setEnrollment(e);
        setModuleProgress(mp);
        setCompletedLessonIds(
          new Set(lp.filter((p) => p.completed).map((p) => p.lessonId)),
        );
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [courseId, user, location.key]);

  if (isLoading) {
    return (
      <div className={styles.loadingWrapper}>
        <Spinner size="lg" label="Cargando curso..." />
      </div>
    );
  }

  if (!course) {
    return <Navigate to={ROUTES.COURSES} replace />;
  }

  return (
    <div className={styles.page}>
      <CourseHeader course={course} enrollment={enrollment} />

      <div className={styles.pageLayout}>
        {/* COLUMNA IZQUIERDA: Tu recorrido paso a paso */}
        <div className={styles.mainContent}>
          <div className={styles.descriptionCard}>
            <h2 className={styles.sectionTitle}>Acerca de este curso</h2>
            <p className={styles.descriptionText}>{course.description}</p>
          </div>

          <h2 className={styles.sectionTitle}>Tu recorrido, paso a paso</h2>
          <div className={styles.modulesList}>
            {course.modules?.map((mod, index) => {
              // Lógica de bloqueo
              const progress = moduleProgress.find(
                (p) => p.moduleId === mod.id,
              );
              const isCompleted = progress?.completed;
              const prevCompleted =
                index === 0 ||
                moduleProgress.find(
                  (p) => p.moduleId === course.modules![index - 1].id,
                )?.completed;
              const isLocked = !prevCompleted;

              return (
                <ModuleAccordion
                  key={mod.id}
                  module={mod}
                  courseId={course.id}
                  index={index}
                  status={
                    isLocked ? "locked" : isCompleted ? "completed" : "current"
                  }
                  progress={progress || null}
                  completedLessonIds={completedLessonIds}
                  defaultOpen={index === 1} // Abre el segundo por defecto como en la foto
                />
              );
            })}
          </div>
        </div>

        {/* COLUMNA DERECHA: Tarjetas verdes y Sidebar */}
        <aside className={styles.rightColumn}>
          {/* Tarjeta Verde "Para tu vida" */}
          <div className={styles.objectivesCard}>
            <h3 className={styles.sidebarTitle}>Para tu vida</h3>
            <ul className={styles.objectivesList}>
              <li>
                <Check size={16} className={styles.checkIcon} />{" "}
                <span>Reconocer el contexto de los textos bíblicos.</span>
              </li>
              <li>
                <Check size={16} className={styles.checkIcon} />{" "}
                <span>Escuchar la Palabra desde tu realidad.</span>
              </li>
              <li>
                <Check size={16} className={styles.checkIcon} />{" "}
                <span>Compartir una lectura en comunidad.</span>
              </li>
              <li>
                <Check size={16} className={styles.checkIcon} />{" "}
                <span>Transformar la reflexión en servicio.</span>
              </li>
            </ul>
          </div>

          {/* Tarjeta Naranja Motivacional */}
          <div className={styles.motivationCard}>
            <div className={styles.heartIconWrapper}>
              <Heart size={20} className={styles.heartIcon} />
            </div>
            <h4 className={styles.motivationTitle}>
              No necesitas saberlo todo
            </h4>
            <p className={styles.motivationText}>
              Solo trae tus preguntas y el deseo de aprender. Cada módulo se
              abre al aprobar el anterior.
            </p>
          </div>

          {enrollment ? (
            <CourseSidebar
              course={course}
              enrollment={enrollment}
              moduleProgress={moduleProgress}
              completedLessonIds={completedLessonIds}
            />
          ) : (
            <div className={styles.enrollCard}>
              <h3 className={styles.enrollCardTitle}>Inscríbete ahora</h3>
              <CourseEnrollButton
                course={course}
                enrollment={enrollment}
                onEnrolled={setEnrollment}
              />
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
