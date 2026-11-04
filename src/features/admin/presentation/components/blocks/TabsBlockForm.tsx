import { useState, useEffect } from "react";
import { Save, Plus, Trash2 } from "lucide-react";
import { Button } from "@shared/components/Button";
import { Input } from "@shared/components/Input";
import { apiAdminRepository } from "../../../infrastructure/ApiAdminRepository";
import type { ContentBlockDetail } from "@core/ports/AdminRepository";
import styles from "./BlockForm.module.css";

interface TabsBlockFormProps {
  block: ContentBlockDetail;
  onSaved: () => void;
}

export function TabsBlockForm({ block, onSaved }: TabsBlockFormProps) {
  const [title, setTitle] = useState(block.tabs?.title ?? "");
  const [items, setItems] = useState(
    block.tabs?.items.map((i) => ({
      tabTitle: i.tabTitle,
      tabContent: i.tabContent,
    })) ?? [{ tabTitle: "", tabContent: "" }],
  );
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    setTitle(block.tabs?.title ?? "");
    setItems(
      block.tabs?.items.map((i) => ({
        tabTitle: i.tabTitle,
        tabContent: i.tabContent,
      })) ?? [{ tabTitle: "", tabContent: "" }],
    );
  }, [block.id]);

  const handleAddTab = () => {
    setItems((prev) => [...prev, { tabTitle: "", tabContent: "" }]);
  };

  const handleRemoveTab = (index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleUpdateTab = (
    index: number,
    field: "tabTitle" | "tabContent",
    value: string,
  ) => {
    setItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    );
  };

  const handleSave = async () => {
    const valid = items.every((i) => i.tabTitle.trim() && i.tabContent.trim());
    if (!valid || items.length === 0) {
      setMessage("Completa todas las pestañas");
      return;
    }

    setIsSaving(true);
    setMessage(null);
    try {
      await apiAdminRepository.updateTabsBlock(block.id, {
        title: title.trim() || undefined,
        items: items.map((i) => ({
          tabTitle: i.tabTitle.trim(),
          tabContent: i.tabContent.trim(),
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
                label={`Título pestaña ${index + 1}`}
                value={item.tabTitle}
                onChange={(e) =>
                  handleUpdateTab(index, "tabTitle", e.target.value)
                }
                fullWidth
              />
              <div className={styles.field}>
                <label className={styles.label}>Contenido</label>
                <textarea
                  className={styles.textarea}
                  value={item.tabContent}
                  onChange={(e) =>
                    handleUpdateTab(index, "tabContent", e.target.value)
                  }
                  rows={4}
                />
              </div>
            </div>
            <div className={styles.itemActions}>
              <button
                type="button"
                className={styles.iconButton}
                onClick={() => handleRemoveTab(index)}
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
        onClick={handleAddTab}
      >
        Agregar pestaña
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
