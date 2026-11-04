import { FileText, ExternalLink, Download } from "lucide-react";
import { Button } from "@shared/components/Button";
import { resolveAssetUrl } from "@shared/utils/assetUrl";
import type { PdfContent as PdfContentType } from "@core/domain/entities/LessonContent";
import styles from "./PdfContent.module.css";

interface PdfContentProps {
  content: PdfContentType;
}

export function PdfContent({ content }: PdfContentProps) {
  const fileUrl = resolveAssetUrl(content.url);

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div className={styles.iconBox}>
          <FileText size={24} />
        </div>
        <div className={styles.info}>
          <h3 className={styles.title}>{content.title || "Documento PDF"}</h3>
          <p className={styles.subtitle}>Documento PDF</p>
        </div>
        <div className={styles.actions}>
          <a href={fileUrl} target="_blank" rel="noopener noreferrer">
            <Button
              variant="outline"
              size="sm"
              leftIcon={<ExternalLink size={16} />}
            >
              Abrir en pestaña
            </Button>
          </a>
          <a href={fileUrl} download>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Download size={16} />}
            >
              Descargar
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
