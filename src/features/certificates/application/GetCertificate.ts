import type { CertificateRepository } from "@core/ports/CertificateRepository";
import type { Certificate } from "@core/domain/entities/Certificate";
import { NotFoundError } from "@core/domain/errors/NotFoundError";

export function makeGetCertificate(certRepo: CertificateRepository) {
  return async (certificateId: string): Promise<Certificate> => {
    const cert = await certRepo.getCertificateById(certificateId);
    if (!cert) {
      throw new NotFoundError("Certificado no encontrado");
    }
    return cert;
  };
}
