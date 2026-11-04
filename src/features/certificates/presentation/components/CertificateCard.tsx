import { Link } from "react-router-dom";
import { Award, Calendar, ExternalLink } from "lucide-react";
import { Card } from "@shared/components/Card";
import { buildRoute } from "@shared/constants/routes";
import { formatDate } from "@shared/utils/formatDate";
import type { Certificate } from "@core/domain/entities/Certificate";
import type { Course } from "@core/domain/entities/Course";
import styles from "./CertificateCard.module.css";

interface CertificateCardProps {
  certificate: Certificate;
  course: Course | null;
}

export function CertificateCard({ certificate, course }: CertificateCardProps) {
  return (
    <Link
      to={buildRoute.certificateDetail(certificate.id)}
      className={styles.link}
    >
      <Card padding="md" hoverable className={styles.card}>
        <div className={styles.iconBox}>
          <Award size={32} />
        </div>

        <div className={styles.body}>
          <h3 className={styles.title}>
            {course?.title ?? "Curso completado"}
          </h3>

          <div className={styles.meta}>
            <Calendar size={14} />
            <span>Emitido el {formatDate(certificate.issuedAt)}</span>
          </div>

          <div className={styles.code}>
            <span className={styles.codeLabel}>Código:</span>
            <code className={styles.codeValue}>
              {certificate.certificateCode.slice(0, 8)}…
            </code>
          </div>
        </div>

        <div className={styles.action}>
          <ExternalLink size={16} />
        </div>
      </Card>
    </Link>
  );
}
