export interface Certificate {
  id: string;
  userId: string;
  courseId: string;
  enrollmentId: string;
  certificateCode: string;
  verificationUrl: string;
  fileUrl: string;
  issuedAt: string;
  revokedAt?: string;
  revocationReason?: string;
}
