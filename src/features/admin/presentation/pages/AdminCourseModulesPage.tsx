import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Plus,
  Pencil,
  Trash2,
  ClipboardList,
  FileText,
} from "lucide-react";
import { Button } from "@shared/components/Button";
import { Card } from "@shared/components/Card";
import { Badge } from "@shared/components/Badge";
import { Input } from "@shared/components/Input";
import { Spinner } from "@shared/components/Spinner";
import { Modal } from "@shared/components/Modal";
import { apiAdminRepository } from "../../infrastructure/ApiAdminRepository";
import { ROUTES, buildRoute } from "@shared/constants/routes";
import type { AdminCourseSummary } from "@core/ports/AdminRepository";
import styles from "./AdminCourseModulesPage.module.css";

export function AdminCourseModulesPage() {
  const { courseId } = useParams<{ courseId: string }>();
  const [course, setCourse] = useState<AdminCourseSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newModuleTitle, setNewModuleTitle] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  const load = async () => {
    if (!courseId) return;
    setError(null);
    try {
      const courses = await apiAdminRepository.getAdminCourses();
      const found = courses.find((c) => c.id === courseId) ?? null;
      setCourse(found);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId]);

  const handleCreateModule = async () => {
    if (!courseId || !newModuleTitle.trim()) return;
    setIsCreating(true);
    try {
      await apiAdminRepository.createModule(courseId, {
        title: newModuleTitle.trim(),
      });
      setShowCreateModal(false);
      setNewModuleTitle("");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al crear");
    } finally {
      setIsCreating(false);
    }
  };

  const handleDeleteModule = async (moduleId: string) => {
    if (!confirm("¿Eliminar este módulo y todas sus lecciones?")) return;
    try {
      await apiAdminRepository.deleteModule(moduleId);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al eliminar");
    }
  };

  const handleCreateQuiz = async (moduleId: string, title: string) => {
    try {
      await apiAdminRepository.createQuiz(moduleId, {
        title: `Evaluación: ${title}`,
      });
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al crear quiz");
    }
  };

  if (isLoading) {
    return (
      <div className={styles.loadingWrapper}>
        <Spinner size="lg" label="Cargando módulos..." />
      </div>
    );
  }

  if (!course || !courseId) {
    return <p>Curso no encontrado.</p>;
  }

  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link to={ROUTES.ADMIN_COURSES}>
          <ArrowLeft size={16} /> Volver a cursos
        </Link>
      </div>

      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>{course.title}</h1>
          <p className={styles.subtitle}>
            {course.modulesCount} módulos · {course.lessonsCount} lecciones
          </p>
        </div>
        <Button
          variant="primary"
          size="md"
          leftIcon={<Plus size={16} />}
          onClick={() => setShowCreateModal(true)}
        >
          Nuevo módulo
        </Button>
      </header>

      {error && <p className={styles.error}>{error}</p>}

      {course.modules.length === 0 ? (
        <Card padding="lg" className={styles.empty}>
          <p>Este curso todavía no tiene módulos.</p>
          <Button
            variant="primary"
            leftIcon={<Plus size={16} />}
            onClick={() => setShowCreateModal(true)}
          >
            Crear primer módulo
          </Button>
        </Card>
      ) : (
        <div className={styles.modulesList}>
          {course.modules.map((mod, index) => (
            <Card key={mod.id} padding="md" className={styles.moduleCard}>
              <div className={styles.moduleHeader}>
                <span className={styles.moduleOrder}>Módulo {index + 1}</span>
                <h3 className={styles.moduleTitle}>{mod.title}</h3>
                <div className={styles.moduleActions}>
                  <Link to={buildRoute.adminModuleEdit(courseId, mod.id)}>
                    <Button
                      variant="ghost"
                      size="sm"
                      leftIcon={<Pencil size={14} />}
                    >
                      Editar
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    size="sm"
                    leftIcon={<Trash2 size={14} />}
                    onClick={() => handleDeleteModule(mod.id)}
                  >
                    Eliminar
                  </Button>
                </div>
              </div>

              <div className={styles.moduleMetrics}>
                <span>
                  <FileText size={14} /> {mod.lessonsCount} lecciones
                </span>
                {mod.quiz ? (
                  <Badge variant="success">
                    <ClipboardList size={12} /> Quiz
                  </Badge>
                ) : (
                  <Badge variant="default">Sin quiz</Badge>
                )}
              </div>

              <ul className={styles.lessonList}>
                {mod.lessons.map((lesson) => (
                  <li key={lesson.id} className={styles.lessonItem}>
                    <span className={styles.lessonOrder}>
                      {lesson.orderNumber}.
                    </span>
                    <span className={styles.lessonTitle}>{lesson.title}</span>
                    <Link
                      to={buildRoute.adminLessonEdit(
                        courseId,
                        mod.id,
                        lesson.id,
                      )}
                    >
                      <Button variant="ghost" size="sm">
                        Editar
                      </Button>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className={styles.quizActions}>
                {mod.quiz ? (
                  <Link to={buildRoute.adminQuizEdit(courseId, mod.id)}>
                    <Button variant="outline" size="sm">
                      Editar quiz
                    </Button>
                  </Link>
                ) : (
                  <Button
                    variant="secondary"
                    size="sm"
                    leftIcon={<Plus size={14} />}
                    onClick={() => handleCreateQuiz(mod.id, mod.title)}
                  >
                    Agregar quiz
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Nuevo módulo"
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <Input
            label="Título del módulo"
            value={newModuleTitle}
            onChange={(e) => setNewModuleTitle(e.target.value)}
            placeholder="Ej: Introducción a la catequesis"
            fullWidth
            autoFocus
          />
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              gap: "0.75rem",
            }}
          >
            <Button
              variant="ghost"
              onClick={() => setShowCreateModal(false)}
              type="button"
            >
              Cancelar
            </Button>
            <Button
              variant="primary"
              onClick={handleCreateModule}
              isLoading={isCreating}
              disabled={!newModuleTitle.trim()}
            >
              Crear módulo
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
