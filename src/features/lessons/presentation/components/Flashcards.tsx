import { useState } from "react";
import { RotateCcw, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@shared/components/Button";
import type { FlashcardsContent } from "@core/domain/entities/LessonContent";
import styles from "./Flashcards.module.css";
import { cn } from "@shared/utils/cn";

interface FlashcardsProps {
  content: FlashcardsContent;
}

export function Flashcards({ content }: FlashcardsProps) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const total = content.cards.length;
  const card = content.cards[index];

  const goPrev = () => {
    setFlipped(false);
    setIndex((i) => (i - 1 + total) % total);
  };

  const goNext = () => {
    setFlipped(false);
    setIndex((i) => (i + 1) % total);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.counter}>
        Tarjeta {index + 1} de {total}
      </div>

      <button
        type="button"
        className={cn(styles.card, flipped && styles.cardFlipped)}
        onClick={() => setFlipped((f) => !f)}
        aria-label={flipped ? "Ver frente" : "Ver reverso"}
      >
        <span className={styles.cardInner}>
          {!flipped ? (
            <>
              <span className={styles.cardLabel}>Pregunta</span>
              <span className={styles.cardText}>{card.front}</span>
            </>
          ) : (
            <>
              <span className={styles.cardLabel}>Respuesta</span>
              <span className={styles.cardText}>{card.back}</span>
            </>
          )}
        </span>
      </button>

      <div className={styles.hint}>
        <RotateCcw size={14} />
        <span>Haz click en la tarjeta para voltearla</span>
      </div>

      <div className={styles.controls}>
        <Button
          variant="outline"
          size="sm"
          leftIcon={<ChevronLeft size={16} />}
          onClick={goPrev}
        >
          Anterior
        </Button>
        <Button
          variant="outline"
          size="sm"
          rightIcon={<ChevronRight size={16} />}
          onClick={goNext}
        >
          Siguiente
        </Button>
      </div>
    </div>
  );
}
