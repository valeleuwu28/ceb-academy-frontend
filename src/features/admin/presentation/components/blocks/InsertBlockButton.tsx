import { Plus } from "lucide-react";
import styles from "./InsertBlockButton.module.css";

interface InsertBlockButtonProps {
  onClick: () => void;
}

export function InsertBlockButton({ onClick }: InsertBlockButtonProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.line} />
      <button
        type="button"
        className={styles.button}
        onClick={onClick}
        aria-label="Insertar bloque aquí"
      >
        <Plus size={16} />
        <span>Agregar bloque aquí</span>
      </button>
      <div className={styles.line} />
    </div>
  );
}
