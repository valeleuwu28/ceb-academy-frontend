import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronDown,
  ChevronUp,
  Pencil,
  Trash2,
  BookOpen,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@shared/components/Button";
import { ROUTES, buildRoute } from "@shared/constants/routes";
import { resolveAssetUrl } from "@shared/utils/assetUrl";
import { apiAdminRepository } from "../../infrastructure/ApiAdminRepository";
import type { AdminCourseSummary } from "@core/ports/AdminRepository";
import styles from "./AdminCourseCard.module.css";
import { cn } from "@shared/utils/cn";

interface AdminCourseCardProps {
  course: AdminCourseSummary;
  onRefresh: () => void;
}

export function AdminCourseCard({ course, onRefresh }: AdminCourseCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const isPublished = course.status === "PUBLISHED";
  const hasImage = Boolean(course.imageUrl);

  // Cálculos visuales
  const completionRate =
    course.enrollmentsCount > 0
      ? Math.round(
          (course.completedEnrollmentsCount / course.enrollmentsCount) * 100,
        )
      : 0;
  const quizzesCount = course.modules.filter((m) => m.quiz).length;

  const handleTogglePublish = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLoading(true);
    try {
      if (isPublished) {
        await apiAdminRepository.updateCourse(course.id, { status: "DRAFT" });
      } else {
        await apiAdminRepository.publishCourse(course.id);
      }
      onRefresh();
    } catch (err) {
      alert("Error al cambiar estado: " + (err as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm("¿Eliminar este curso permanentemente?")) return;
    try {
      await apiAdminRepository.deleteCourse(course.id);
      onRefresh();
    } catch (err) {
      alert("Error al eliminar");
    }
  };

  return (
    <div className={cn(styles.card, isOpen && styles.cardOpen)}>
      {/* CABECERA (SIEMPRE VISIBLE) */}
      <div className={styles.header} onClick={() => setIsOpen(!isOpen)}>
        <div className={styles.thumb}>
          {hasImage ? (
            <img src={resolveAssetUrl(course.imageUrl)} alt="" />
          ) : (
            <BookOpen size={24} />
          )}
        </div>

        <div className={styles.titleInfo}>
          <h3 className={styles.title}>{course.title}</h3>
          <p className={styles.meta}>
            {course.modulesCount} módulos · {course.lessonsCount} lecciones · 6
            h
          </p>
        </div>

        <div className={styles.headerActions}>
          <span
            className={cn(
              styles.badge,
              isPublished ? styles.badgePub : styles.badgeDraft,
            )}
          >
            {isPublished ? "Publicado" : "Borrador"}
          </span>

          <Link
            to={buildRoute.adminCourseEdit(course.id)}
            onClick={(e) => e.stopPropagation()}
          >
            <Button variant="outline" size="sm" className={styles.btnEdit}>
              Editar
            </Button>
          </Link>

          <button
            className={styles.btnDeleteIcon}
            onClick={handleDelete}
            title="Eliminar"
          >
            <Trash2 size={18} />
          </button>

          <div className={styles.chevron}>
            {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </div>
        </div>
      </div>

      {/* CUERPO EXPANDIBLE */}
      {isOpen && (
        <div className={styles.body}>
          <p className={styles.description}>
            {course.shortDescription ||
              "Sin descripción. Añade una para que los estudiantes sepan de qué trata."}
          </p>

          <div className={styles.statsRow}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>
                {course.enrollmentsCount}
              </span>
              <span className={styles.statLabel}>Estudiantes inscritos</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{completionRate}%</span>
              <span className={styles.statLabel}>Finalización</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{quizzesCount}</span>
              <span className={styles.statLabel}>Quizzes configurados</span>
            </div>
          </div>

          <div className={styles.actionsRow}>
            <Link to={buildRoute.adminCourseModules(course.id)}>
              <Button variant="primary" className={styles.btnPrimary}>
                Gestionar módulos
              </Button>
            </Link>

            <Link to={buildRoute.courseDetail(course.id)}>
              <Button variant="outline" className={styles.btnOutline}>
                Vista del estudiante
              </Button>
            </Link>

            <Button
              variant="outline"
              className={styles.btnOutline}
              onClick={handleTogglePublish}
              isLoading={isLoading}
            >
              {isPublished ? "Despublicar" : "Publicar"}
            </Button>

            <Button
              variant="ghost"
              className={styles.btnDanger}
              onClick={handleDelete}
            >
              Eliminar
            </Button>
          </div>

          <div className={styles.footer}>
            <span>
              Publicado el{" "}
              {new Date(course.createdAt).toLocaleDateString("es-ES", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
            <span>
              Última edición:{" "}
              {new Date(course.createdAt).toLocaleDateString("es-ES", {
                day: "numeric",
                month: "short",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
