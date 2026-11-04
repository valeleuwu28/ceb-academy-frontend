import { Circle, CheckCircle2 } from "lucide-react";
import styles from "./QuizOption.module.css";
import { cn } from "@shared/utils/cn";

interface QuizOptionProps {
  id: string;
  text: string;
  isSelected: boolean;
  onSelect: (id: string) => void;
  name: string;
}

export function QuizOption({
  id,
  text,
  isSelected,
  onSelect,
  name,
}: QuizOptionProps) {
  return (
    <label
      className={cn(styles.option, isSelected && styles.optionSelected)}
      htmlFor={id}
    >
      <input
        type="radio"
        id={id}
        name={name}
        value={id}
        checked={isSelected}
        onChange={() => onSelect(id)}
        className={styles.input}
      />
      <span className={styles.icon}>
        {isSelected ? (
          <CheckCircle2 size={20} className={styles.iconSelected} />
        ) : (
          <Circle size={20} className={styles.iconDefault} />
        )}
      </span>
      <span className={styles.text}>{text}</span>
    </label>
  );
}
