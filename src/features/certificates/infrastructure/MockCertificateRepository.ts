import type { CertificateRepository } from "@core/ports/CertificateRepository";
import type { Certificate } from "@core/domain/entities/Certificate";
import { certificatesMock } from "@mocks/certificates.mock";
import { delay } from "@shared/utils/delay";

let certificatesStore: Certificate[] = [...certificatesMock];

export class MockCertificateRepository implements CertificateRepository {
  async getCertificateById(id: string): Promise<Certificate | null> {
    await delay(300);
    return certificatesStore.find((c) => c.id === id) ?? null;
  }

  async getCertificatesByUser(userId: string): Promise<Certificate[]> {
    await delay(350);
    return certificatesStore
      .filter((c) => c.userId === userId && !c.revokedAt)
      .sort((a, b) => {
        return new Date(b.issuedAt).getTime() - new Date(a.issuedAt).getTime();
      });
  }

  async getCertificateByEnrollment(
    enrollmentId: string,
  ): Promise<Certificate | null> {
    await delay(200);
    return (
      certificatesStore.find((c) => c.enrollmentId === enrollmentId) ?? null
    );
  }

  async issueCertificate(
    userId: string,
    courseId: string,
    enrollmentId: string,
  ): Promise<Certificate> {
    await delay(500);

    // Si ya existe, lo devolvemos
    const existing = certificatesStore.find(
      (c) => c.enrollmentId === enrollmentId,
    );
    if (existing) return existing;

    const code = crypto.randomUUID();
    const certificate: Certificate = {
      id: `cert-${Date.now()}`,
      userId,
      courseId,
      enrollmentId,
      certificateCode: code,
      verificationUrl: `https://ceb.bo/verificar/${code}`,
      fileUrl: `/assets/certificates/${code}.pdf`,
      issuedAt: new Date().toISOString(),
    };

    certificatesStore = [...certificatesStore, certificate];
    return certificate;
  }
}

export const mockCertificateRepository = new MockCertificateRepository();
