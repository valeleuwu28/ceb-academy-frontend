import { useEffect, useState } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import { Download, ExternalLink, Copy, Check } from "lucide-react";
import { Spinner } from "@shared/components/Spinner";
import { Button } from "@shared/components/Button";
import { CertificatePreview } from "../components/CertificatePreview";
import { useAuth } from "@shared/hooks/useAuth";
import { ROUTES } from "@shared/constants/routes";
import { makeGetCertificate } from "../../application/GetCertificate";
import { mockCertificateRepository } from "../../infrastructure/MockCertificateRepository";
import { mockCourseRepository } from "@features/courses/infrastructure/MockCourseRepository";
import type { Certificate } from "@core/domain/entities/Certificate";
import type { Course } from "@core/domain/entities/Course";
import styles from "./CertificatePage.module.css";

export function CertificatePage() {
  const { certificateId } = useParams<{ certificateId: string }>();
  const { user } = useAuth();

  const [certificate, setCertificate] = useState<Certificate | null>(null);
  const [course, setCourse] = useState<Course | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!certificateId) return;
    let cancelled = false;
    setIsLoading(true);

    const getCertificate = makeGetCertificate(mockCertificateRepository);

    getCertificate(certificateId)
      .then(async (cert) => {
        if (cancelled) return;
        setCertificate(cert);
        const c = await mockCourseRepository.getCourseById(cert.courseId);
        if (!cancelled) setCourse(c);
      })
      .catch(() => {
        if (!cancelled) setCertificate(null);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [certificateId]);

  const handleCopyCode = async () => {
    if (!certificate) return;
    try {
      await navigator.clipboard.writeText(certificate.certificateCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  if (isLoading) {
    return (
      <div className={styles.loadingWrapper}>
        <Spinner size="lg" label="Cargando certificado..." />
      </div>
    );
  }

  if (!certificate || !user) {
    return <Navigate to={ROUTES.CERTIFICATES} replace />;
  }

  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link to={ROUTES.CERTIFICATES}>← Volver a mis certificados</Link>
      </div>

      <CertificatePreview
        certificate={certificate}
        course={course}
        user={user}
      />

      <div className={styles.actions}>
        <a href={certificate.fileUrl} download>
          <Button variant="primary" size="lg" leftIcon={<Download size={18} />}>
            Descargar PDF
          </Button>
        </a>

        <a
          href={certificate.verificationUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button
            variant="outline"
            size="lg"
            leftIcon={<ExternalLink size={18} />}
          >
            Verificar en línea
          </Button>
        </a>

        <Button
          variant="ghost"
          size="lg"
          leftIcon={copied ? <Check size={18} /> : <Copy size={18} />}
          onClick={handleCopyCode}
        >
          {copied ? "Copiado" : "Copiar código"}
        </Button>
      </div>
    </div>
  );
}
