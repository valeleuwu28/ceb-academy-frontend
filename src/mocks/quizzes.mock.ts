import type { Quiz } from "@core/domain/entities/Quiz";

export const quizzesMock: Quiz[] = [
  {
    id: "quiz-mod-001",
    moduleId: "mod-001", // ← CAMBIA
    title: "Evaluación: Introducción a la catequesis",
    description:
      "Comprueba lo que aprendiste sobre los fundamentos de la catequesis.",
    passingScore: 60,
    maxAttempts: null,
    questions: [
      {
        id: "q-001",
        text: "¿Qué significa la palabra 'catequesis'?",
        type: "MULTIPLE_CHOICE",
        points: 1,
        options: [
          { id: "q-001-a", text: "Enseñar doctrina de memoria" },
          { id: "q-001-b", text: "Hacer resonar / instruir de viva voz" },
          { id: "q-001-c", text: "Rezar en comunidad" },
          { id: "q-001-d", text: "Estudiar teología" },
        ],
      },
      {
        id: "q-002",
        text: "¿Cuál es el objetivo principal de la catequesis?",
        type: "MULTIPLE_CHOICE",
        points: 1,
        options: [
          { id: "q-002-a", text: "Aumentar el número de fieles" },
          { id: "q-002-b", text: "Hacer madurar la fe de los creyentes" },
          { id: "q-002-c", text: "Construir templos" },
          { id: "q-002-d", text: "Organizar eventos parroquiales" },
        ],
      },
      {
        id: "q-003",
        text: "La catequesis nace en la Iglesia primitiva como preparación de los catecúmenos para el bautismo.",
        type: "TRUE_FALSE",
        points: 1,
        options: [
          { id: "q-003-a", text: "Verdadero" },
          { id: "q-003-b", text: "Falso" },
        ],
      },
      {
        id: "q-004",
        text: "¿Cuál de estos NO es un objetivo de la catequesis?",
        type: "MULTIPLE_CHOICE",
        points: 1,
        options: [
          { id: "q-004-a", text: "Profundizar en la fe" },
          { id: "q-004-b", text: "Celebrar la fe" },
          { id: "q-004-c", text: "Acumular conocimiento académico" },
          { id: "q-004-d", text: "Vivir la fe en la caridad" },
        ],
      },
      {
        id: "q-005",
        text: "El catequista es principalmente un profesor que transmite información.",
        type: "TRUE_FALSE",
        points: 1,
        options: [
          { id: "q-005-a", text: "Verdadero" },
          { id: "q-005-b", text: "Falso" },
        ],
      },
    ],
  },
  {
    id: "quiz-mod-002",
    moduleId: "mod-002", // ← CAMBIA
    title: "Evaluación: La fe cristiana",
    description: "Verifica tu comprensión sobre la fe y la Trinidad.",
    passingScore: 60,
    maxAttempts: null,
    questions: [
      {
        id: "q-101",
        text: "¿Qué es la fe?",
        type: "MULTIPLE_CHOICE",
        points: 1,
        options: [
          { id: "q-101-a", text: "Un simple sentimiento" },
          { id: "q-101-b", text: "Un acto libre de entrega a Dios" },
          { id: "q-101-c", text: "Una costumbre familiar" },
          { id: "q-101-d", text: "Un conocimiento académico" },
        ],
      },
      {
        id: "q-102",
        text: "¿Cuántas Personas hay en la Santísima Trinidad?",
        type: "MULTIPLE_CHOICE",
        points: 1,
        options: [
          { id: "q-102-a", text: "Una" },
          { id: "q-102-b", text: "Dos" },
          { id: "q-102-c", text: "Tres" },
          { id: "q-102-d", text: "Cuatro" },
        ],
      },
      {
        id: "q-103",
        text: "El Padre, el Hijo y el Espíritu Santo son tres dioses distintos.",
        type: "TRUE_FALSE",
        points: 1,
        options: [
          { id: "q-103-a", text: "Verdadero" },
          { id: "q-103-b", text: "Falso" },
        ],
      },
    ],
  },
  {
    id: "quiz-mod-003",
    moduleId: "mod-003", // ← CAMBIA
    title: "Evaluación: Metodología catequética",
    description: "Verifica tu comprensión del método ver-juzgar-actuar.",
    passingScore: 60,
    maxAttempts: null,
    questions: [
      {
        id: "q-201",
        text: "¿Cuáles son los tres pasos del método ver-juzgar-actuar?",
        type: "MULTIPLE_CHOICE",
        points: 1,
        options: [
          { id: "q-201-a", text: "Leer, escribir, rezar" },
          { id: "q-201-b", text: "Ver, juzgar, actuar" },
          { id: "q-201-c", text: "Orar, cantar, servir" },
          { id: "q-201-d", text: "Estudiar, memorizar, repetir" },
        ],
      },
    ],
  },
];

export const quizAnswerKey: Record<string, string> = {
  "q-001": "q-001-b",
  "q-002": "q-002-b",
  "q-003": "q-003-a",
  "q-004": "q-004-c",
  "q-005": "q-005-b",
  "q-101": "q-101-b",
  "q-102": "q-102-c",
  "q-103": "q-103-b",
  "q-201": "q-201-b",
};
