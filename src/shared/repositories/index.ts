import { ENV } from "@shared/config/env";
import { apiCourseRepository } from "@features/courses/infrastructure/ApiCourseRepository";
import { mockCourseRepository } from "@features/courses/infrastructure/MockCourseRepository";
import { apiProgressRepository } from "@features/progress/infraestructure/ApiProgressRepository";
import { mockProgressRepository } from "@features/progress/infraestructure/MockProgressRepository";
import { apiLessonRepository } from "@features/lessons/infrastructure/ApiLessonRepository";
import { mockLessonRepository } from "@features/lessons/infrastructure/MockLessonRepository";
import { apiQuizRepository } from "@features/quiz/infrastructure/ApiQuizRepository";
import { mockQuizRepository } from "@features/quiz/infrastructure/MockQuizRepository";

export const courseRepository = ENV.USE_MOCKS
  ? mockCourseRepository
  : apiCourseRepository;

export const progressRepository = ENV.USE_MOCKS
  ? mockProgressRepository
  : apiProgressRepository;

export const lessonRepository = ENV.USE_MOCKS
  ? mockLessonRepository
  : apiLessonRepository;
export const quizRepository = ENV.USE_MOCKS
  ? mockQuizRepository
  : apiQuizRepository;
