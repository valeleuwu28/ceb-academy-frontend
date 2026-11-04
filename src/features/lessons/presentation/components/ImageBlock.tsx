import type { ImageContent } from "@core/domain/entities/LessonContent";
import { resolveAssetUrl } from "@shared/utils/assetUrl";
import styles from "./ImageBlock.module.css";

interface ImageBlockProps {
  content: ImageContent;
}

export function ImageBlock({ content }: ImageBlockProps) {
  return (
    <figure className={styles.figure}>
      <img
        src={resolveAssetUrl(content.url)}
        alt={content.alt || "Imagen de la lección"}
        className={styles.image}
      />
      {content.caption && (
        <figcaption className={styles.caption}>{content.caption}</figcaption>
      )}
    </figure>
  );
}
