import type { Course } from "@core/domain/entities/Course";

export const coursesMock: Course[] = [
  {
    id: "course-001",
    title: "Catequesis Fundamental",
    slug: "catequesis-fundamental",
    description:
      "Curso introductorio a los fundamentos de la catequesis en la Iglesia Católica. Aprenderás el rol del catequista, la metodología y los contenidos esenciales para acompañar procesos de fe.",
    shortDescription:
      "Introducción a los fundamentos de la catequesis católica.",
    imageUrl: "/assets/images/placeholder-course.jpg",
    status: "PUBLISHED",
    totalModules: 4,
    estimatedDuration: "8 semanas",
    modules: [],
  },
  {
    id: "course-002",
    title: "Liturgia y Sacramentos",
    slug: "liturgia-sacramentos",
    description:
      "Estudio de la liturgia de la Iglesia y los siete sacramentos, su significado teológico y su celebración.",
    shortDescription: "Los siete sacramentos y la liturgia de la Iglesia.",
    imageUrl: "/assets/images/placeholder-course.jpg",
    status: "PUBLISHED",
    totalModules: 6,
    estimatedDuration: "10 semanas",
    modules: [],
  },
  {
    id: "course-003",
    title: "Doctrina Social de la Iglesia",
    slug: "doctrina-social",
    description:
      "Principios de la Doctrina Social de la Iglesia y su aplicación en la realidad boliviana.",
    shortDescription: "Principios de la DSI aplicados a Bolivia.",
    imageUrl: "/assets/images/placeholder-course.jpg",
    status: "PUBLISHED",
    totalModules: 5,
    estimatedDuration: "6 semanas",
    modules: [],
  },
  {
    id: "course-004",
    title: "Sagrada Escritura",
    slug: "sagrada-escritura",
    description:
      "Introducción a la Biblia: estructura, géneros literarios y métodos de lectura orante.",
    shortDescription: "Introducción a la Biblia y su lectura.",
    imageUrl: "/assets/images/placeholder-course.jpg",
    status: "PUBLISHED",
    totalModules: 7,
    estimatedDuration: "12 semanas",
    modules: [],
  },
];
