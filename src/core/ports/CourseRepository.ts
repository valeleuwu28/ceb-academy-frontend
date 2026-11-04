import type { Course } from "@core/domain/entities/Course";
import type { Module } from "@core/domain/entities/Module";

export interface CourseDetail extends Course {
  modules: Module[];
}

export interface CourseRepository {
  getAvailableCourses(): Promise<Course[]>;
  getCourseById(idOrSlug: string): Promise<CourseDetail | null>;
  getMyCourses(userId: string): Promise<Course[]>;
}
