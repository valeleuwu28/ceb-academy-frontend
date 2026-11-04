import type { Module } from "./Module";

export type CourseStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export interface Course {
  [x: string]: any;
  modules: any;
  id: string;
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  imageUrl: string;
  status: CourseStatus;
  totalModules: number;
  estimatedDuration?: string;
  sectionId?: string;
  sectionName?: string;
}
