import type { User } from "@core/domain/entities/User";

export interface MockUser extends User {
  password: string;
}

export const usersMock: MockUser[] = [
  {
    id: "user-001",
    username: "valentina",
    email: "valentina@ceb.bo",
    fullName: "Valentina Bravo",
    role: "student",
    isActive: true,
    password: "ceb2026",
  },
  {
    id: "user-002",
    username: "admin",
    email: "admin@ceb.bo",
    fullName: "Administrador CEB",
    role: "admin",
    isActive: true,
    password: "admin2026",
  },
];
