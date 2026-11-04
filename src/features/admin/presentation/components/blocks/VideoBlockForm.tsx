import { useState, useEffect } from "react";
import { Save } from "lucide-react";
import { Button } from "@shared/components/Button";
import { Input } from "@shared/components/Input";
import { apiAdminRepository } from "../../../infrastructure/ApiAdminRepository";
import type { ContentBlockDetail } from "@core/ports/AdminRepository";
import styles from "./BlockForm.module.css";
import { normalizeYouTubeUrl, isYouTubeUrl } from "@shared/utils/youtube";
import { FileUploader } from "@shared/components/FileUploader/FileUploader";

interface VideoBlockFormProps {
  block: ContentBlockDetail;
  onSaved: () => void;
}

export function VideoBlockForm({ block, onSaved }: VideoBlockFormProps) {
  const [fileUrl, setFileUrl] = useState(block.media?.fileUrl ?? "");
  const [title, setTitle] = useState(block.media?.title ?? "");
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    setFileUrl(block.media?.fileUrl ?? "");
    setTitle(block.media?.title ?? "");
  }, [block.id]);

  const handleSave = async () => {
    if (!fileUrl.trim()) return;
    setIsSaving(true);
    setMessage(null);

    try {
      // ✅ AQUÍ NORMALIZAMOS ANTES DE GUARDAR
      const normalizedUrl = isYouTubeUrl(fileUrl)
        ? normalizeYouTubeUrl(fileUrl)
        : fileUrl.trim();

      await apiAdminRepository.updateMediaBlock(block.id, {
        mediaType: "VIDEO",
        fileUrl: normalizedUrl, // Guardamos el link ya convertido a /embed/
        title: title.trim() || undefined,
      });

      setMessage("Guardado ✅");
      onSaved();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Error");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className={styles.form}>
      <FileUploader
        label="Video"
        value={fileUrl}
        onChange={(url) =>
          setFileUrl(isYouTubeUrl(url) ? normalizeYouTubeUrl(url) : url)
        }
        accept="video/*"
        helperText="Puedes subir MP4, WebM o pegar un link de YouTube"
        placeholder="https://www.youtube.com/watch?v=... o /uploads/videos/..."
      />
      <p className={styles.message}>
        💡 Para YouTube usa el formato <code>/embed/VIDEO_ID</code>. Si pegas el
        link normal, la app lo convertirá automáticamente al guardar.
      </p>

      <Input
        label="Título (opcional)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        fullWidth
      />

      <div className={styles.footer}>
        {message && <span className={styles.message}>{message}</span>}
        <Button
          variant="primary"
          size="sm"
          leftIcon={<Save size={14} />}
          onClick={handleSave}
          isLoading={isSaving}
          disabled={!fileUrl.trim()}
        >
          Guardar bloque
        </Button>
      </div>
    </div>
  );
}
