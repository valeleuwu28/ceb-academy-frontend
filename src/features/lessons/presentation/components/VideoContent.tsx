import { resolveAssetUrl } from "@shared/utils/assetUrl";
import type { VideoContent as VideoContentType } from "@core/domain/entities/LessonContent";
import styles from "./VideoContent.module.css";

interface VideoContentProps {
  content: VideoContentType;
}

export function VideoContent({ content }: VideoContentProps) {
  const videoUrl = resolveAssetUrl(content.url);

  return (
    <div className={styles.wrapper}>
      {content.title && <h3 className={styles.title}>{content.title}</h3>}
      <div className={styles.frame}>
        <iframe
          src={videoUrl}
          title={content.title ?? "Video"}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className={styles.iframe}
        />
      </div>
    </div>
  );
}
