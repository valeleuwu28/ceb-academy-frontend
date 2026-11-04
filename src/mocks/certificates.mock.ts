import type { Certificate } from "@core/domain/entities/Certificate";

export const certificatesMock: Certificate[] = [
  {
    id: "cert-001",
    userId: "user-001",
    courseId: "course-003",
    enrollmentId: "enr-003",
    certificateCode: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    verificationUrl:
      "https://ceb.bo/verificar/a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    fileUrl: "/assets/certificates/cert-001.pdf",
    issuedAt: "2026-07-15T16:30:00Z",
  },
];
