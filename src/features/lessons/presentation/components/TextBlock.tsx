import type { TextContent } from "@core/domain/entities/LessonContent";
import styles from "./TextBlock.module.css";

interface TextBlockProps {
  content: TextContent;
}

/**
 * Renderiza texto con saltos de línea preservados.
 * No interpreta Markdown todavía: se puede añadir después con `react-markdown`.
 */
export function TextBlock({ content }: TextBlockProps) {
  return (
    <article className={styles.block}>
      {content.title && <h2 className={styles.title}>{content.title}</h2>}
      <div className={styles.body}>
        {content.body.split("\n\n").map((paragraph, i) => (
          <p key={i} className={styles.paragraph}>
            {paragraph}
          </p>
        ))}
      </div>
    </article>
  );
}
