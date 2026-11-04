import styles from "./QuizProgress.module.css";

interface QuizProgressProps {
  current: number; // 1-based
  total: number;
}

export function QuizProgress({ current, total }: QuizProgressProps) {
  const pct = (current / total) * 100;
  return (
    <div className={styles.wrapper}>
      <div className={styles.info}>
        <span className={styles.text}>
          Pregunta {current} de {total}
        </span>
        <span className={styles.pct}>{Math.round(pct)}%</span>
      </div>
      <div className={styles.track}>
        <div className={styles.fill} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
