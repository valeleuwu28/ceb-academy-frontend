import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Award } from "lucide-react";
import { Spinner } from "@shared/components/Spinner";
import { EmptyState } from "@shared/components/EmptyState";
import { Button } from "@shared/components/Button";
import { CertificateCard } from "../components/CertificateCard";
import { useAuth } from "@shared/hooks/useAuth";
import { ROUTES } from "@shared/constants/routes";
import { makeGetCertificatesByUser } from "../../application/GetCertificatesByUser";
import { mockCertificateRepository } from "../../infrastructure/MockCertificateRepository";
import { mockCourseRepository } from "@features/courses/infrastructure/MockCourseRepository";
import type { Certificate } from "@core/domain/entities/Certificate";
import type { Course } from "@core/domain/entities/Course";
import styles from "./CertificatesPage.module.css";

interface CertificateWithCourse {
  certificate: Certificate;
  course: Course | null;
}

export function CertificatesPage() {
  const { user } = useAuth();
  const [items, setItems] = useState<CertificateWithCourse[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    setIsLoading(true);

    const getCertificates = makeGetCertificatesByUser(
      mockCertificateRepository,
    );

    Promise.all([
      getCertificates(user.id),
      mockCourseRepository.getMyCourses(user.id),
    ])
      .then(([certs, courses]) => {
        if (cancelled) return;
        const byId = new Map(courses.map((c) => [c.id, c]));
        setItems(
          certs.map((certificate) => ({
            certificate,
            course: byId.get(certificate.courseId) ?? null,
          })),
        );
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [user]);

  if (isLoading) {
    return (
      <div className={styles.loadingWrapper}>
        <Spinner size="lg" label="Cargando certificados..." />
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Mis certificados</h1>
        <p className={styles.subtitle}>
          Aquí encontrarás todos los certificados que has obtenido al completar
          tus cursos.
        </p>
      </header>

      {items.length === 0 ? (
        <EmptyState
          icon={<Award size={48} />}
          title="Aún no tienes certificados"
          description="Cuando completes todos los módulos de un curso, recibirás tu certificado automáticamente."
          action={
            <Link to={ROUTES.MY_COURSES}>
              <Button variant="primary">Ver mis cursos</Button>
            </Link>
          }
        />
      ) : (
        <div className={styles.list}>
          {items.map(({ certificate, course }) => (
            <CertificateCard
              key={certificate.id}
              certificate={certificate}
              course={course}
            />
          ))}
        </div>
      )}
    </div>
  );
}
