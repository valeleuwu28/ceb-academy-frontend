import { CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@shared/components/Button";
import { ProgressBar } from "@shared/components/ProgressBar";
import type { QuizAttempt } from "@core/domain/entities/QuizAttempt";
import styles from "./QuizResult.module.css";
import { cn } from "@shared/utils/cn";

interface QuizResultProps {
  attempt: QuizAttempt;
  totalQuestions: number;
  onRetry: () => void;
  onContinue: () => void;
}

export function QuizResult({ attempt, onRetry, onContinue }: QuizResultProps) {
  const isPassed = attempt.passed;

  return (
    <div
      className={cn(styles.wrapper, isPassed ? styles.passed : styles.failed)}
    >
      <div className={styles.iconBox}>
        {isPassed ? (
          <CheckCircle2 size={56} className={styles.iconSuccess} />
        ) : (
          <XCircle size={56} className={styles.iconDanger} />
        )}
      </div>

      <h2 className={styles.title}>
        {isPassed ? "¡Aprobado!" : "No aprobado"}
      </h2>

      <div className={styles.scoreBox}>
        <span className={styles.scoreValue}>{attempt.score}%</span>
        <span className={styles.scoreLabel}>
          {isPassed ? "Nota final" : "Necesitas ≥ 60%"}
        </span>
      </div>

      <div className={styles.progressWrapper}>
        <ProgressBar
          value={attempt.score}
          size="md"
          variant={isPassed ? "success" : "warning"}
        />
      </div>

      {attempt.passed ? (
        <p className={styles.message}>
          ¡Aprobaste! Puedes continuar al siguiente módulo.
        </p>
      ) : (
        <p className={styles.message}>
          Respondiste correctamente {attempt.score}% de las preguntas. Necesitas
          al menos 60%. Puedes intentarlo de nuevo.
        </p>
      )}

      <div className={styles.actions}>
        {!isPassed && (
          <Button variant="outline" size="lg" onClick={onRetry}>
            Reintentar
          </Button>
        )}
        <Button variant="primary" size="lg" onClick={onContinue}>
          {isPassed ? "Continuar" : "Volver al curso"}
        </Button>
      </div>
    </div>
  );
}
