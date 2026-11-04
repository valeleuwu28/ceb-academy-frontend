import { useState, useEffect } from "react";
import { Save } from "lucide-react";
import { Button } from "@shared/components/Button";
import { Input } from "@shared/components/Input";
import { apiAdminRepository } from "../../../infrastructure/ApiAdminRepository";
import type { ContentBlockDetail } from "@core/ports/AdminRepository";
import styles from "./BlockForm.module.css";

interface TextBlockFormProps {
  block: ContentBlockDetail;
  onSaved: () => void;
}

export function TextBlockForm({ block, onSaved }: TextBlockFormProps) {
  const [title, setTitle] = useState(block.text?.title ?? "");
  const [body, setBody] = useState(block.text?.body ?? "");
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    setTitle(block.text?.title ?? "");
    setBody(block.text?.body ?? "");
  }, [block.id]);

  const handleSave = async () => {
    if (!body.trim()) return;
    setIsSaving(true);
    setMessage(null);
    try {
      await apiAdminRepository.updateTextBlock(block.id, {
        title: title.trim() || undefined,
        body,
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
      <Input
        label="Título (opcional)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        fullWidth
      />

      <div className={styles.field}>
        <label className={styles.label}>Contenido</label>
        <textarea
          className={styles.textarea}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={8}
          placeholder="Escribe el contenido. Puedes separar párrafos con líneas en blanco."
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
          disabled={!body.trim()}
        >
          Guardar bloque
        </Button>
      </div>
    </div>
  );
}
