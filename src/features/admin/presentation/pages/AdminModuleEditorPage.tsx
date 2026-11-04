import { useEffect, useState, type FormEvent } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Save, ArrowLeft, Plus, Trash2 } from "lucide-react";
import { Button } from "@shared/components/Button";
import { Input } from "@shared/components/Input";
import { Spinner } from "@shared/components/Spinner";
import { Card } from "@shared/components/Card";
import { Modal } from "@shared/components/Modal";
import { apiAdminRepository } from "../../infrastructure/ApiAdminRepository";
import { ROUTES, buildRoute } from "@shared/constants/routes";
import type { AdminModuleDetail } from "@core/ports/AdminRepository";
import styles from "./AdminModuleEditorPage.module.css";

export function AdminModuleEditorPage() {
  const { courseId, moduleId } = useParams<{
    courseId: string;
    moduleId: string;
  }>();
  const navigate = useNavigate();

  const [module, setModule] = useState<AdminModuleDetail | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [passingScore, setPassingScore] = useState(60);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const [showCreateLesson, setShowCreateLesson] = useState(false);
  const [newLessonTitle, setNewLessonTitle] = useState("");
  const [isCreatingLesson, setIsCreatingLesson] = useState(false);

  useEffect(() => {
    if (!moduleId) return;
    apiAdminRepository
      .getModuleDetail(moduleId)
      .then((m) => {
        setModule(m);
        setTitle(m.title);
        setDescription(m.description ?? "");
        setPassingScore(m.passingScore);
      })
      .catch((e) => setError(e.message))
      .finally(() => setIsLoading(false));
  }, [moduleId]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!moduleId) return;
    setIsSaving(true);
    setError(null);
    setMessage(null);
    try {
      await apiAdminRepository.updateModule(moduleId, {
        title: title.trim(),
        description: description.trim() || undefined,
        passingScore,
      });
      setMessage("Cambios guardados ✅");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error");
    } finally {
      setIsSaving(false);
    }
  };

  const handleCreateLesson = async () => {
    if (!moduleId || !newLessonTitle.trim()) return;
    setIsCreatingLesson(true);
    try {
      const { id } = await apiAdminRepository.createLesson(moduleId, {
        title: newLessonTitle.trim(),
      });
      setShowCreateLesson(false);
      setNewLessonTitle("");
      // Redirigir al editor de la lección
      navigate(buildRoute.adminLessonEdit(courseId!, moduleId, id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error");
    } finally {
      setIsCreatingLesson(false);
    }
  };

  if (isLoading) {
    return (
      <div className={styles.loadingWrapper}>
        <Spinner size="lg" label="Cargando módulo..." />
      </div>
    );
  }

  if (!module || !courseId || !moduleId) {
    return <p>Módulo no encontrado.</p>;
  }

  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link to={buildRoute.adminCourseModules(courseId)}>
          <ArrowLeft size={16} /> Volver a módulos
        </Link>
      </div>

      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Editar módulo</h1>
          <p className={styles.subtitle}>Módulo {module.orderNumber}</p>
        </div>
      </header>

      {error && <p className={styles.error}>{error}</p>}
      {message && <p className={styles.message}>{message}</p>}

      <form onSubmit={handleSubmit} className={styles.form}>
        <Card padding="lg">
          <h2 className={styles.sectionTitle}>Información del módulo</h2>

          <Input
            label="Título *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            fullWidth
            required
          />

          <div className={styles.field}>
            <label className={styles.label}>Descripción</label>
            <textarea
              className={styles.textarea}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
            />
          </div>

          <Input
            label="Nota mínima para aprobar (%)"
            type="number"
            min={0}
            max={100}
            value={String(passingScore)}
            onChange={(e) => setPassingScore(Number(e.target.value))}
            fullWidth
          />
        </Card>

        <div className={styles.formActions}>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            leftIcon={<Save size={16} />}
            isLoading={isSaving}
          >
            Guardar cambios
          </Button>
        </div>
      </form>

      <Card padding="md" className={styles.lessonsCard}>
        <div className={styles.lessonsHeader}>
          <h3 className={styles.sectionTitle}>Lecciones</h3>
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus size={14} />}
            onClick={() => setShowCreateLesson(true)}
          >
            Nueva lección
          </Button>
        </div>

        <p className={styles.hint}>
          Para editar el contenido de cada lección, ve a{" "}
          <Link to={buildRoute.adminCourseModules(courseId)}>
            la gestión de módulos
          </Link>{" "}
          y haz click en "Editar" en la lección.
        </p>
      </Card>

      <Modal
        isOpen={showCreateLesson}
        onClose={() => setShowCreateLesson(false)}
        title="Nueva lección"
      >
        <div className={styles.modalForm}>
          <Input
            label="Título de la lección"
            value={newLessonTitle}
            onChange={(e) => setNewLessonTitle(e.target.value)}
            placeholder="Ej: ¿Qué es la catequesis?"
            fullWidth
            autoFocus
          />
          <div className={styles.modalActions}>
            <Button variant="ghost" onClick={() => setShowCreateLesson(false)}>
              Cancelar
            </Button>
            <Button
              variant="primary"
              onClick={handleCreateLesson}
              isLoading={isCreatingLesson}
              disabled={!newLessonTitle.trim()}
            >
              Crear y editar contenido
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
