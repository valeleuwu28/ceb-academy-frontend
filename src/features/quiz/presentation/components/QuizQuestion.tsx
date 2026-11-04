import { QuizOption } from "./QuizOption";
import type { Question } from "@core/domain/entities/Quiz";
import styles from "./QuizQuestion.module.css";

interface QuizQuestionProps {
  question: Question;
  selectedOptionId: string | null;
  onSelect: (optionId: string) => void;
}

export function QuizQuestion({
  question,
  selectedOptionId,
  onSelect,
}: QuizQuestionProps) {
  return (
    <div className={styles.wrapper}>
      <h2 className={styles.question}>{question.text}</h2>

      <div className={styles.options}>
        {question.options.map((option) => (
          <QuizOption
            key={option.id}
            id={option.id}
            name={question.id}
            text={option.text}
            isSelected={selectedOptionId === option.id}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  );
}
