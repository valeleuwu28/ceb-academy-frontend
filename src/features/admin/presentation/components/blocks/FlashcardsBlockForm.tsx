import { useState, useEffect } from "react";
import { Save, Plus, Trash2 } from "lucide-react";
import { Button } from "@shared/components/Button";
import { Input } from "@shared/components/Input";
import { apiAdminRepository } from "../../../infrastructure/ApiAdminRepository";
import type { ContentBlockDetail } from "@core/ports/AdminRepository";
import styles from "./BlockForm.module.css";

interface FlashcardsBlockFormProps {
  block: ContentBlockDetail;
  onSaved: () => void;
}

export function FlashcardsBlockForm({
  block,
  onSaved,
}: FlashcardsBlockFormProps) {
  const [title, setTitle] = useState(block.flashcards?.title ?? "");
  const [items, setItems] = useState(
    block.flashcards?.items.map((i) => ({
      frontText: i.frontText,
      backText: i.backText,
    })) ?? [{ frontText: "", backText: "" }],
  );
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    setTitle(block.flashcards?.title ?? "");
    setItems(
      block.flashcards?.items.map((i) => ({
        frontText: i.frontText,
        backText: i.backText,
      })) ?? [{ frontText: "", backText: "" }],
    );
  }, [block.id]);

  const handleAddCard = () => {
    setItems((prev) => [...prev, { frontText: "", backText: "" }]);
  };

  const handleRemoveCard = (index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleUpdateCard = (
    index: number,
    field: "frontText" | "backText",
    value: string,
  ) => {
    setItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    );
  };

  const handleSave = async () => {
    const valid = items.every((i) => i.frontText.trim() && i.backText.trim());
    if (!valid || items.length === 0) {
      setMessage("Completa todas las tarjetas");
      return;
    }

    setIsSaving(true);
    setMessage(null);
    try {
      await apiAdminRepository.updateFlashcardsBlock(block.id, {
        title: title.trim() || undefined,
        items: items.map((i) => ({
          frontText: i.frontText.trim(),
          backText: i.backText.trim(),
        })),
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

      <div className={styles.list}>
        {items.map((item, index) => (
          <div key={index} className={styles.listItem}>
            <div className={styles.itemFields}>
              <Input
                label={`Frente ${index + 1}`}
                value={item.frontText}
                onChange={(e) =>
                  handleUpdateCard(index, "frontText", e.target.value)
                }
                fullWidth
              />
              <Input
                label={`Reverso ${index + 1}`}
                value={item.backText}
                onChange={(e) =>
                  handleUpdateCard(index, "backText", e.target.value)
                }
                fullWidth
              />
            </div>
            <div className={styles.itemActions}>
              <button
                type="button"
                className={styles.iconButton}
                onClick={() => handleRemoveCard(index)}
                disabled={items.length === 1}
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <Button
        variant="outline"
        size="sm"
        leftIcon={<Plus size={14} />}
        onClick={handleAddCard}
      >
        Agregar tarjeta
      </Button>

      <div className={styles.footer}>
        {message && <span className={styles.message}>{message}</span>}
        <Button
          variant="primary"
          size="sm"
          leftIcon={<Save size={14} />}
          onClick={handleSave}
          isLoading={isSaving}
        >
          Guardar bloque
        </Button>
      </div>
    </div>
  );
}
