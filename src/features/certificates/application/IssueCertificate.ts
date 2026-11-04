import type { CertificateRepository } from "@core/ports/CertificateRepository";
import type { Certificate } from "@core/domain/entities/Certificate";

export interface IssueCertificateInput {
  userId: string;
  courseId: string;
  enrollmentId: string;
}

export function makeIssueCertificate(certRepo: CertificateRepository) {
  return async (input: IssueCertificateInput): Promise<Certificate> => {
    return certRepo.issueCertificate(
      input.userId,
      input.courseId,
      input.enrollmentId,
    );
  };
}
