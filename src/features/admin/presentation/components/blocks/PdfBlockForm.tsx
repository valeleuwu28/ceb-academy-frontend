// PdfBlockForm.tsx
import { useState, useEffect } from "react";
import { Save } from "lucide-react";
import { Button } from "@shared/components/Button";
import { Input } from "@shared/components/Input";
import { apiAdminRepository } from "../../../infrastructure/ApiAdminRepository";
import type { ContentBlockDetail } from "@core/ports/AdminRepository";
import styles from "./BlockForm.module.css";
import { FileUploader } from "@shared/components/FileUploader/FileUploader";

interface PdfBlockFormProps {
  block: ContentBlockDetail;
  onSaved: () => void;
}

export function PdfBlockForm({ block, onSaved }: PdfBlockFormProps) {
  const [fileUrl, setFileUrl] = useState(block.media?.fileUrl ?? "");
  const [title, setTitle] = useState(block.media?.title ?? "");
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    setFileUrl(block.media?.fileUrl ?? "");
    setTitle(block.media?.title ?? "");
  }, [block.id]);

  const handleSave = async () => {
    if (!fileUrl.trim() || !title.trim()) return;
    setIsSaving(true);
    try {
      await apiAdminRepository.updateMediaBlock(block.id, {
        mediaType: "PDF",
        fileUrl: fileUrl.trim(),
        title: title.trim(),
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
        label="Documento PDF"
        value={fileUrl}
        onChange={setFileUrl}
        accept="application/pdf"
        helperText="Máximo 200 MB"
        placeholder="/uploads/pdfs/... o https://..."
      />
      <Input
        label="Título del documento *"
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
          disabled={!fileUrl.trim() || !title.trim()}
        >
          Guardar bloque
        </Button>
      </div>
    </div>
  );
}
