import { useState, useEffect } from "react";
import { Save, Image as ImageIcon } from "lucide-react";
import { Button } from "@shared/components/Button";
import { Input } from "@shared/components/Input";
import { apiAdminRepository } from "../../../infrastructure/ApiAdminRepository";
import type { ContentBlockDetail } from "@core/ports/AdminRepository";
import styles from "./BlockForm.module.css";
import { FileUploader } from "@/shared/components/FileUploader/FileUploader";

interface ImageBlockFormProps {
  block: ContentBlockDetail;
  onSaved: () => void;
}

export function ImageBlockForm({ block, onSaved }: ImageBlockFormProps) {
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
    if (!fileUrl.trim()) return;
    setIsSaving(true);
    setMessage(null);
    try {
      await apiAdminRepository.updateMediaBlock(block.id, {
        mediaType: "IMAGE",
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
        label="Imagen"
        value={fileUrl}
        onChange={setFileUrl}
        accept="image/*"
        helperText="Puedes subir JPG, PNG, WEBP, GIF o SVG"
        placeholder="/uploads/images/... o https://..."
      />

      {fileUrl && (
        <div
          style={{
            padding: "var(--space-2)",
            background: "var(--color-bg)",
            borderRadius: "var(--radius-md)",
            textAlign: "center",
          }}
        >
          <img
            src={fileUrl}
            alt="Vista previa"
            style={{ maxHeight: 200, borderRadius: "var(--radius-sm)" }}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        </div>
      )}

      <Input
        label="Título / alt"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        fullWidth
      />

      <div className={styles.field}>
        <label className={styles.label}>Descripción (caption)</label>
        <textarea
          className={styles.textarea}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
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
