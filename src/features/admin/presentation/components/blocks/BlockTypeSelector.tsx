import { Modal } from "@shared/components/Modal";
import {
  FileText,
  Image as ImageIcon,
  Video,
  Music,
  FileType,
  Layers,
  Columns,
} from "lucide-react";
import type { BlockType } from "@core/ports/AdminRepository";
import styles from "./BlockTypeSelector.module.css";

interface BlockTypeSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (type: BlockType) => void;
}

const options: Array<{
  type: BlockType;
  label: string;
  description: string;
  icon: typeof FileText;
}> = [
  {
    type: "TEXT",
    label: "Texto",
    description: "Párrafos, títulos y contenido en formato markdown simple",
    icon: FileText,
  },
  {
    type: "IMAGE",
    label: "Imagen",
    description: "Muestra una imagen con texto alternativo y caption",
    icon: ImageIcon,
  },
  {
    type: "VIDEO",
    label: "Video",
    description: "Video embebido (YouTube, Vimeo, etc.)",
    icon: Video,
  },
  {
    type: "AUDIO",
    label: "Audio",
    description: "Archivo de audio reproducible",
    icon: Music,
  },
  {
    type: "PDF",
    label: "PDF",
    description: "Documento PDF descargable",
    icon: FileType,
  },
  {
    type: "FLASHCARD",
    label: "Flashcards",
    description: "Tarjetas interactivas frente/reverso",
    icon: Layers,
  },
  {
    type: "TABS",
    label: "Pestañas",
    description: "Contenido organizado en tabs horizontales",
    icon: Columns,
  },
];

export function BlockTypeSelector({
  isOpen,
  onClose,
  onSelect,
}: BlockTypeSelectorProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Agregar bloque" size="md">
      <div className={styles.grid}>
        {options.map(({ type, label, description, icon: Icon }) => (
          <button
            key={type}
            type="button"
            className={styles.option}
            onClick={() => {
              onSelect(type);
              onClose();
            }}
          >
            <span className={styles.iconBox}>
              <Icon size={20} />
            </span>
            <span className={styles.optionContent}>
              <span className={styles.optionLabel}>{label}</span>
              <span className={styles.optionDescription}>{description}</span>
            </span>
          </button>
        ))}
      </div>
    </Modal>
  );
}
