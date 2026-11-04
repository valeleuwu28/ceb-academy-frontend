import { Music } from "lucide-react";
import { resolveAssetUrl } from "@shared/utils/assetUrl";
import type { AudioContent } from "@core/domain/entities/LessonContent";
import styles from "./AudioBlock.module.css";

interface AudioBlockProps {
  content: AudioContent;
}

export function AudioBlock({ content }: AudioBlockProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <Music size={20} />
        <h3 className={styles.title}>
          {content.title || "Audio de la lección"}
        </h3>
      </div>
      <audio
        src={resolveAssetUrl(content.url)}
        controls
        className={styles.player}
      />
    </div>
  );
}
