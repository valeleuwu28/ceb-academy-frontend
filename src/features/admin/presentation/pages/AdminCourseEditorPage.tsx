import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { Save, ArrowLeft, Info } from "lucide-react";
import { Button } from "@shared/components/Button";
import { Input } from "@shared/components/Input";
import { Spinner } from "@shared/components/Spinner";
import { Card } from "@shared/components/Card";
import { Badge } from "@shared/components/Badge";
import { FileUploader } from "@shared/components/FileUploader/FileUploader";
import { apiAdminRepository } from "../../infrastructure/ApiAdminRepository";
import { ROUTES, buildRoute } from "@shared/constants/routes";
import { resolveAssetUrl } from "@shared/utils/assetUrl";
import type { Section } from "@core/ports/AdminRepository";
import styles from "./AdminCourseEditorPage.module.css";

export function AdminCourseEditorPage() {
  const { courseId } = useParams<{ courseId?: string }>();
  const navigate = useNavigate();
  const isEditing = Boolean(courseId);

  // Estados del formulario
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [sectionId, setSectionId] = useState("");
  const [fileUrl, setFileUrl] = useState("");
  const [status, setStatus] = useState<"DRAFT" | "PUBLISHED">("DRAFT");

  // Estados de la UI
  const [sections, setSections] = useState<Section[]>([]);
  const [isLoading, setIsLoading] = useState(isEditing);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    // 1. Cargamos las secciones permitidas para este admin
    apiAdminRepository.getMySections().then(setSections).catch(console.error);

    // 2. Si estamos editando, cargamos los datos del curso
    if (!courseId) return;
    apiAdminRepository
      .getCourseDetail(courseId)
      .then((c) => {
        setTitle(c.title);
        setDescription(c.description || "");
        setSectionId(c.sectionId || "");
        setFileUrl(c.imageUrl || "");
        setStatus(c.status as "DRAFT" | "PUBLISHED");
      })
      .catch((e) => setError(e.message))
      .finally(() => setIsLoading(false));
  }, [courseId]);

  const buildPayload = (forceStatus?: "DRAFT" | "PUBLISHED") => ({
    title: title.trim(),
    slug: title
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-"),
    description: description.trim(),
    shortDescription: description.trim().slice(0, 150) + "...",
    imageUrl: fileUrl.trim(),
    sectionId: Number(sectionId),
    status: forceStatus || status,
  });

  const handleSaveDraft = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!title.trim() || !sectionId) {
      setError("El título y el área de formación son obligatorios.");
      return;
    }
    setIsSaving(true);
    setError(null);
    try {
      const payload = buildPayload("DRAFT");
      if (isEditing && courseId) {
        await apiAdminRepository.updateCourse(courseId, payload);
        setMessage("Borrador guardado ✅");
      } else {
        const { id } = await apiAdminRepository.createCourse(payload);
        navigate(buildRoute.adminCourseEdit(id), { replace: true });
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handlePublish = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!title.trim() || !sectionId) {
      setError("Completa los datos básicos antes de publicar.");
      return;
    }
    setIsSaving(true);
    setError(null);
    try {
      if (!courseId) {
        setError("Primero guarda el curso y añade módulos antes de publicar.");
        return;
      }
      // 1. Guardamos los datos asegurando que el status sea PUBLISHED
      await apiAdminRepository.updateCourse(
        courseId,
        buildPayload("PUBLISHED"),
      );
      // 2. Llamamos al endpoint de publicar (que valida que tenga módulos)
      await apiAdminRepository.publishCourse(courseId);

      setStatus("PUBLISHED");
      setMessage("Curso publicado exitosamente 🚀");
    } catch (err: any) {
      setError(
        err.message.includes("módulos")
          ? "Agrega al menos un módulo antes de publicar."
          : err.message,
      );
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className={styles.loadingWrapper}>
        <Spinner size="lg" />
      </div>
    );
  }

  const currentSectionName =
    sections.find((s) => s.id === sectionId)?.name || "General";

  return (
    <div className={styles.page}>
      {/* HEADER */}
      <header className={styles.header}>
        <div>
          <p className={styles.kicker}>
            <Link to={ROUTES.ADMIN_COURSES}>CURSOS</Link> /{" "}
            {title || "NUEVO CURSO"} / EDITAR
          </p>
          <h1 className={styles.title}>
            {isEditing ? "Editar curso" : "Crear curso"}
          </h1>
          <p className={styles.subtitle}>
            Cuida la primera invitación que verá cada estudiante.
          </p>
        </div>
        <Badge variant={status === "PUBLISHED" ? "success" : "warning"}>
          {status === "PUBLISHED" ? "Publicado" : "Borrador"}
        </Badge>
      </header>

      {error && <p className={styles.error}>{error}</p>}
      {message && <p className={styles.message}>{message}</p>}

      <div className={styles.layout}>
        {/* COLUMNA IZQUIERDA: FORMULARIO */}
        <div className={styles.mainCol}>
          <Card padding="lg" className={styles.formCard}>
            <h2 className={styles.sectionTitle}>Información del curso</h2>

            <div className={styles.field}>
              <label className={styles.label}>Título del curso *</label>
              <input
                className={styles.input}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ej: Biblia para la vida cotidiana"
              />
              <p className={styles.hint}>
                Un título claro y cercano. Máximo 80 caracteres.
              </p>
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Descripción *</label>
              <textarea
                className={styles.textarea}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                placeholder="Describe de qué trata el curso..."
              />
              <p className={styles.hint}>
                Este texto aparecerá en el detalle del curso.
              </p>
            </div>

            <div className={styles.rowFields}>
              <div className={styles.field}>
                <label className={styles.label}>Área de formación *</label>
                <select
                  className={styles.select}
                  value={sectionId}
                  onChange={(e) => setSectionId(e.target.value)}
                >
                  <option value="">Selecciona un área</option>
                  {sections.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Nivel (Visual)</label>
                <select className={styles.select} disabled>
                  <option value="inicial">Inicial</option>
                  <option value="medio">Medio</option>
                  <option value="avanzado">Avanzado</option>
                </select>
              </div>
            </div>
          </Card>

          <Card padding="lg" className={styles.formCard}>
            <h2 className={styles.sectionTitle}>Imagen de portada</h2>

            <div className={styles.imagePreviewBox}>
              {fileUrl ? (
                <img
                  src={resolveAssetUrl(fileUrl)}
                  alt="Portada"
                  className={styles.previewImg}
                />
              ) : (
                <div className={styles.previewPlaceholder}>Sin imagen</div>
              )}
            </div>

            <FileUploader
              label=""
              value={fileUrl}
              onChange={setFileUrl}
              accept="image/*"
              helperText="Arrastra una imagen o selecciona un archivo. JPG o PNG. Máximo 5 MB. Recomendado: 1600 x 900 px."
            />
          </Card>

          {/* BOTONES DE ACCIÓN */}
          <div className={styles.actions}>
            <Link to={ROUTES.ADMIN_COURSES}>
              <Button variant="ghost" type="button">
                Cancelar
              </Button>
            </Link>
            <div style={{ display: "flex", gap: "12px" }}>
              <Button
                variant="outline"
                onClick={handleSaveDraft}
                isLoading={isSaving && status === "DRAFT"}
              >
                Guardar Borrador
              </Button>
              <Button
                variant="primary"
                onClick={handlePublish}
                isLoading={isSaving && status === "PUBLISHED"}
                className={styles.btnPrimary}
              >
                Guardar y Publicar
              </Button>
            </div>
          </div>
        </div>

        {/* COLUMNA DERECHA: VISTA PREVIA Y SIDEBAR */}
        <div className={styles.sideCol}>
          <Card padding="md" className={styles.previewCard}>
            <h3 className={styles.sideTitle}>Vista previa</h3>
            <div className={styles.coursePreview}>
              {fileUrl ? (
                <img
                  src={resolveAssetUrl(fileUrl)}
                  alt="Preview"
                  className={styles.previewImage}
                />
              ) : (
                <div className={styles.previewPlaceholder}>Sin portada</div>
              )}
              <Badge variant="default">
                {currentSectionName}
              </Badge>
              <h4 className={styles.previewTitle}>
                {title || "Título del curso"}
              </h4>
              <p className={styles.previewMeta}>
                4 módulos · 12 lecciones · 6 h
              </p>
            </div>
          </Card>

          <div className={styles.infoBox}>
            <Info size={20} className={styles.infoIcon} />
            <div>
              <h4 className={styles.infoTitle}>Los cambios serán visibles</h4>
              <p className={styles.infoText}>
                {status === "PUBLISHED"
                  ? "Este curso está publicado. Revisa el contenido antes de guardar; tus estudiantes verán la versión actualizada."
                  : "Este curso es un borrador. Solo tú puedes verlo hasta que lo publiques."}
              </p>
            </div>
          </div>

          {isEditing && (
            <Card padding="md" className={styles.manageCard}>
              <h3 className={styles.sideTitle}>Contenido del curso</h3>
              <p className={styles.manageText}>
                Gestiona las lecciones y quizzes desde el programa.
              </p>
              <Link to={buildRoute.adminCourseModules(courseId!)}>
                <Button variant="outline" fullWidth>
                  Gestionar módulos
                </Button>
              </Link>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
