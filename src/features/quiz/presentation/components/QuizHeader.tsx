import { ClipboardList } from "lucide-react";
import { Badge } from "@shared/components/Badge";
import type { Quiz } from "@core/domain/entities/Quiz";
import styles from "./QuizHeader.module.css";

interface QuizHeaderProps {
  quiz: Quiz;
}

export function QuizHeader({ quiz }: QuizHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.iconBox}>
        <ClipboardList size={32} />
      </div>

      <div className={styles.info}>
        <Badge variant="info">{quiz.questions.length} preguntas</Badge>
        <h1 className={styles.title}>{quiz.title}</h1>
        {quiz.description && (
          <p className={styles.description}>{quiz.description}</p>
        )}
        <p className={styles.hint}>
          Necesitas <strong>≥ {quiz.passingScore}%</strong> para aprobar.
          Intentos ilimitados.
        </p>
      </div>
    </header>
  );
}
