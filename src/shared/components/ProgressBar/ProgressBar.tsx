import styles from "./ProgressBar.module.css";
import { cn } from "@shared/utils/cn";

interface ProgressBarProps {
  value: number; // 0..100
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  variant?: "primary" | "success" | "warning";
}

export function ProgressBar({
  value,
  size = "md",
  showLabel = false,
  variant = "primary",
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={styles.wrapper}>
      <div className={cn(styles.track, styles[size])}>
        <div
          className={cn(styles.fill, styles[variant])}
          style={{ width: `${clamped}%` }}
        />
      </div>
      {showLabel && (
        <span className={styles.label}>{Math.round(clamped)}%</span>
      )}
    </div>
  );
}
