import type { CertificateRepository } from "@core/ports/CertificateRepository";
import type { Certificate } from "@core/domain/entities/Certificate";

export function makeGetCertificatesByUser(certRepo: CertificateRepository) {
  return async (userId: string): Promise<Certificate[]> => {
    return certRepo.getCertificatesByUser(userId);
  };
}
