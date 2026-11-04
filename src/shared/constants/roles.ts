export const ROLES = {
  ADMIN: "admin",
  EDITOR: "editor",
  STUDENT: "student",
} as const;

export type RoleName = (typeof ROLES)[keyof typeof ROLES];
