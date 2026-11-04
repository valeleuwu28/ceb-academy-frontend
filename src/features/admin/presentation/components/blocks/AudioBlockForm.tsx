import { useState, useEffect } from "react";
import { Save } from "lucide-react";
import { Button } from "@shared/components/Button";
import { Input } from "@shared/components/Input";
import { FileUploader } from "@shared/components/FileUploader/FileUploader";
import { apiAdminRepository } from "../../../infrastructure/ApiAdminRepository";
import type { ContentBlockDetail } from "@core/ports/AdminRepository";
import styles from "./BlockForm.module.css";

interface AudioBlockFormProps {
  block: ContentBlockDetail;
  onSaved: () => void;
}

export function AudioBlockForm({ block, onSaved }: AudioBlockFormProps) {
  const [fileUrl, setFileUrl] = useState(block.media?.fileUrl ?? "");
  const [title, setTitle] = useState(block.media?.title ?? "");
  const [description, setDescription] = useState(
    block.media?.description ?? "",
  );
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    setFileUrl(block.media?.fileUrl ?? "");
    setTitle(block.media?.title ?? "");
    setDescription(block.media?.description ?? "");
  }, [block.id]);

  const handleSave = async () => {
    if (!fileUrl.trim()) {
      setMessage("Debes subir un archivo de audio o pegar una URL");
      return;
    }

    setIsSaving(true);
    setMessage(null);
    try {
      await apiAdminRepository.updateMediaBlock(block.id, {
        mediaType: "AUDIO",
        fileUrl: fileUrl.trim(),
        title: title.trim() || undefined,
        description: description.trim() || undefined,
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
        label="Archivo de audio"
        value={fileUrl}
        onChange={setFileUrl}
        accept="audio/*"
        helperText="MP3, WAV, OGG o WebM · Máximo 200 MB"
        placeholder="/uploads/audios/... o https://..."
      />

      {/* Vista previa del audio */}
      {fileUrl && (
        <div
          style={{
            padding: "var(--space-3)",
            background: "var(--color-bg)",
            borderRadius: "var(--radius-md)",
          }}
        >
          <audio
            src={fileUrl}
            controls
            style={{ width: "100%" }}
            onError={(e) => {
              // Si el audio no carga, no rompemos la UI
              (e.target as HTMLAudioElement).style.opacity = "0.5";
            }}
          />
        </div>
      )}

      <Input
        label="Título (opcional)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Ej: Canto de entrada"
        fullWidth
      />

      <div className={styles.field}>
        <label className={styles.label}>Descripción (opcional)</label>
        <textarea
          className={styles.textarea}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          placeholder="Breve descripción del audio"
        />
      </div>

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
