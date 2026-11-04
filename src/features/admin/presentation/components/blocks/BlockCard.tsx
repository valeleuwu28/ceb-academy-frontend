import { useState } from "react";
import {
  ChevronUp,
  ChevronDown,
  Trash2,
  GripVertical,
  Save,
} from "lucide-react";
import { Button } from "@shared/components/Button";
import type { ContentBlockDetail } from "@core/ports/AdminRepository";
import styles from "./BlockCard.module.css";

interface BlockCardProps {
  block: ContentBlockDetail;
  index: number;
  total: number;
  label: string;
  icon: React.ReactNode;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onDelete: () => void;
  children: React.ReactNode;
}

export function BlockCard({
  block,
  index,
  total,
  label,
  icon,
  onMoveUp,
  onMoveDown,
  onDelete,
  children,
}: BlockCardProps) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className={styles.card}>
      <header className={styles.header}>
        <span className={styles.grip}>
          <GripVertical size={16} />
        </span>

        <span className={styles.typeIcon}>{icon}</span>

        <button
          type="button"
          className={styles.headerContent}
          onClick={() => setIsOpen((v) => !v)}
        >
          <span className={styles.typeLabel}>{label}</span>
          <span className={styles.blockNumber}>Bloque {block.orderNumber}</span>
        </button>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.iconButton}
            onClick={onMoveUp}
            disabled={index === 0}
            aria-label="Mover arriba"
          >
            <ChevronUp size={16} />
          </button>
          <button
            type="button"
            className={styles.iconButton}
            onClick={onMoveDown}
            disabled={index === total - 1}
            aria-label="Mover abajo"
          >
            <ChevronDown size={16} />
          </button>
          <button
            type="button"
            className={`${styles.iconButton} ${styles.dangerButton}`}
            onClick={onDelete}
            aria-label="Eliminar bloque"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </header>

      {isOpen && <div className={styles.body}>{children}</div>}
    </div>
  );
}
