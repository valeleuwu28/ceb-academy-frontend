import type { Module } from "@core/domain/entities/Module";

export const modulesMock: Module[] = [
  // Curso 1: Catequesis Fundamental
  {
    id: "mod-001",
    courseId: "course-001",
    title: "Introducción a la catequesis",
    description: "Qué es la catequesis y quién es el catequista.",
    order: 1,
    passingScore: 60,
    lessons: [],
    quiz: null,
  },
  {
    id: "mod-002",
    courseId: "course-001",
    title: "La fe cristiana",
    description: "Contenidos fundamentales de la fe.",
    order: 2,
    passingScore: 60,
    lessons: [],
    quiz: null,
  },
  {
    id: "mod-003",
    courseId: "course-001",
    title: "Metodología catequética",
    description: "Cómo acompañar procesos de fe.",
    order: 3,
    passingScore: 60,
    lessons: [],
    quiz: null,
  },
  {
    id: "mod-004",
    courseId: "course-001",
    title: "La comunidad cristiana",
    description: "El rol de la comunidad en la catequesis.",
    order: 4,
    passingScore: 60,
    lessons: [],
    quiz: null,
  },

  // Curso 2: Liturgia y Sacramentos
  {
    id: "mod-101",
    courseId: "course-002",
    title: "Introducción a la liturgia",
    order: 1,
    passingScore: 60,
    lessons: [],
    quiz: null,
  },
  {
    id: "mod-102",
    courseId: "course-002",
    title: "Los sacramentos de iniciación",
    order: 2,
    passingScore: 60,
    lessons: [],
    quiz: null,
  },
  {
    id: "mod-103",
    courseId: "course-002",
    title: "Sacramentos de curación",
    order: 3,
    passingScore: 60,
    lessons: [],
    quiz: null,
  },
];
