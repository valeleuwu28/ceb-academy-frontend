import type { Certificate } from "@core/domain/entities/Certificate";

export interface CertificateRepository {
  getCertificateById(id: string): Promise<Certificate | null>;
  getCertificatesByUser(userId: string): Promise<Certificate[]>;
  getCertificateByEnrollment(enrollmentId: string): Promise<Certificate | null>;
  issueCertificate(
    userId: string,
    courseId: string,
    enrollmentId: string,
  ): Promise<Certificate>;
}
