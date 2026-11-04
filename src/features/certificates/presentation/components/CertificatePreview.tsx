import { Award, CheckCircle2 } from "lucide-react";
import { formatDate } from "@shared/utils/formatDate";
import type { Certificate } from "@core/domain/entities/Certificate";
import type { Course } from "@core/domain/entities/Course";
import type { User } from "@core/domain/entities/User";
import styles from "./CertificatePreview.module.css";

interface CertificatePreviewProps {
  certificate: Certificate;
  course: Course | null;
  user: User;
}

export function CertificatePreview({
  certificate,
  course,
  user,
}: CertificatePreviewProps) {
  return (
    <article className={styles.certificate}>
      <div className={styles.border}>
        <div className={styles.content}>
          <header className={styles.header}>
            <div className={styles.seal}>
              <Award size={48} />
            </div>
            <p className={styles.institution}>
              Conferencia Episcopal Boliviana
            </p>
            <p className={styles.platform}>CEB Academy</p>
          </header>

          <div className={styles.body}>
            <p className={styles.kicker}>Certificado de finalización</p>

            <p className={styles.lead}>Se certifica que</p>
            <h1 className={styles.studentName}>{user.fullName}</h1>

            <p className={styles.lead}>
              ha completado satisfactoriamente el curso
            </p>
            <h2 className={styles.courseName}>{course?.title ?? "Curso"}</h2>

            <div className={styles.metaRow}>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Fecha de emisión</span>
                <span className={styles.metaValue}>
                  {formatDate(certificate.issuedAt)}
                </span>
              </div>

              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Código</span>
                <span className={styles.metaValue}>
                  {certificate.certificateCode.slice(0, 13)}…
                </span>
              </div>
            </div>
          </div>

          <footer className={styles.footer}>
            <div className={styles.signatureLine} />
            <p className={styles.signatureLabel}>
              Autoridad eclesiástica competente
            </p>

            <div className={styles.verified}>
              <CheckCircle2 size={14} />
              <span>Certificado verificable en línea</span>
            </div>
          </footer>
        </div>
      </div>
    </article>
  );
}
