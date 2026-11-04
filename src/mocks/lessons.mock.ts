import type { Lesson } from "@core/domain/entities/Lesson";

export const lessonsMock: Lesson[] = [
  // ===== Módulo 1: Introducción a la catequesis =====
  {
    id: "les-001",
    moduleId: "mod-001",
    title: "¿Qué es la catequesis?",
    description: "Definición, origen y misión de la catequesis.",
    order: 1,
    estimatedMinutes: 10,
    contents: [
      {
        id: "blk-001-1",
        type: "TEXT",
        order: 1,
        title: "Introducción",
        body: "La **catequesis** es la acción de la Iglesia que busca hacer madurar la fe de los creyentes. No es solo transmitir información, sino acompañar a las personas en su encuentro con Cristo.\n\nEl término viene del griego *katechein*, que significa 'hacer resonar' o 'instruir de viva voz'. En la Iglesia primitiva, la catequesis era la preparación de los catecúmenos para el bautismo.",
      },
      {
        id: "blk-001-2",
        type: "IMAGE",
        order: 2,
        url: "/assets/images/placeholder-course.jpg",
        alt: "Catequesis en comunidad",
        caption:
          "La catequesis siempre se realiza en comunidad, nunca en solitario.",
      },
      {
        id: "blk-001-3",
        type: "TEXT",
        order: 3,
        title: "Objetivos de la catequesis",
        body: "1. **Profundizar en la fe**: ayudar a comprender y vivir el Evangelio.\n2. **Celebrar la fe**: introducir en la liturgia y los sacramentos.\n3. **Vivir la fe**: formar en la caridad y el servicio.\n4. **Testimoniar la fe**: dar razón de la esperanza cristiana.",
      },
      {
        id: "blk-001-4",
        type: "FLASHCARD",
        order: 4,
        cards: [
          {
            front: "¿Qué significa 'catequesis'?",
            back: "Del griego 'katechein': hacer resonar, instruir de viva voz.",
          },
          {
            front: "¿Cuál es el objetivo principal de la catequesis?",
            back: "Hacer madurar la fe de los creyentes y acompañarlos en su encuentro con Cristo.",
          },
          {
            front: "¿Dónde nace la catequesis?",
            back: "En la Iglesia primitiva, como preparación de los catecúmenos para el bautismo.",
          },
        ],
      },
      {
        id: "blk-001-5",
        type: "TABS",
        order: 5,
        tabs: [
          {
            title: "Historia",
            content:
              "La catequesis nace en la Iglesia primitiva con los catecúmenos. En el siglo II, San Justino describe cómo se preparaba a los nuevos creyentes. Durante la Edad Media, la catequesis se centró en la memorización de las verdades fundamentales. Tras el Concilio Vaticano II, se renovó profundamente, poniendo énfasis en la experiencia de fe y la participación activa.",
          },
          {
            title: "Metodología",
            content:
              "La catequesis moderna utiliza el método **ver-juzgar-actuar**: partir de la realidad, iluminarla con la Palabra de Dios y comprometerse en la acción. También se apoya en recursos pedagógicos variados: narración, arte, música, dinámicas grupales y oración comunitaria.",
          },
          {
            title: "Rol del catequista",
            content:
              "El catequista es un **acompañante**, no un profesor. Su tarea es crear condiciones para el encuentro con Cristo, escuchar, animar y dar testimonio. Debe tener formación doctrinal, espiritual y pedagógica, y vivir en coherencia con lo que enseña.",
          },
        ],
      },
      {
        id: "blk-001-6",
        type: "VIDEO",
        order: 6,
        title: "Video introductorio",
        url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        thumbnailUrl: "/assets/images/placeholder-course.jpg",
      },
      {
        id: "blk-001-7",
        type: "PDF",
        order: 7,
        title: "Documento: Catechesi Tradendae (resumen)",
        url: "/assets/pdfs/catechesi-tradendae.pdf",
      },
    ],
  },
  {
    id: "les-002",
    moduleId: "mod-001",
    title: "El catequista como acompañante",
    description: "Perfil y misión del catequista.",
    order: 2,
    estimatedMinutes: 12,
    contents: [
      {
        id: "blk-002-1",
        type: "TEXT",
        order: 1,
        title: "El perfil del catequista",
        body: "El catequista no es un simple transmisor de contenidos. Es un **testigo** de la fe que acompaña a otros en su camino. La Iglesia pide al catequista cuatro cualidades fundamentales:\n\n- **Identidad cristiana sólida**: vivir coherentemente su fe.\n- **Formación doctrinal**: conocer la fe que transmite.\n- **Capacidad pedagógica**: saber adaptarse a cada persona.\n- **Espíritu de servicio**: poner sus dones al servicio de la comunidad.",
      },
      {
        id: "blk-002-2",
        type: "IMAGE",
        order: 2,
        url: "/assets/images/placeholder-course.jpg",
        alt: "Catequista acompañando a un grupo",
        caption: "El catequista acompaña, no dirige.",
      },
      {
        id: "blk-002-3",
        type: "TEXT",
        order: 3,
        title: "La espiritualidad del catequista",
        body: "El catequista está llamado a cultivar una vida de oración, a alimentarse de la Palabra y los sacramentos, y a vivir en comunidad. Solo desde una experiencia profunda de Dios puede acompañar a otros hacia Él.",
      },
    ],
  },
  {
    id: "les-003",
    moduleId: "mod-001",
    title: "Historia de la catequesis",
    order: 3,
    estimatedMinutes: 15,
    contents: [
      {
        id: "blk-003-1",
        type: "TEXT",
        order: 1,
        title: "Los orígenes",
        body: "La catequesis tiene sus raíces en el mismo Jesús, que enseñaba a sus discípulos y los preparaba para la misión. Después de Pentecostés, los apóstoles continuaron esta tarea, formando a los primeros cristianos.",
      },
    ],
  },

  // ===== Módulo 2: La fe cristiana =====
  {
    id: "les-101",
    moduleId: "mod-002",
    title: "Creer en Dios",
    order: 1,
    estimatedMinutes: 10,
    contents: [
      {
        id: "blk-101-1",
        type: "TEXT",
        order: 1,
        title: "¿Qué es creer?",
        body: "Creer es un acto libre y personal por el cual nos entregamos a Dios. No es simplemente aceptar una idea, sino confiar en Alguien. La fe es a la vez un don de Dios y una respuesta humana.",
      },
      {
        id: "blk-101-2",
        type: "FLASHCARD",
        order: 2,
        cards: [
          {
            front: "¿Qué es la fe?",
            back: "Un acto libre por el cual nos entregamos a Dios, confiando en Él.",
          },
          {
            front: "¿La fe es solo un sentimiento?",
            back: "No. Es un acto de la inteligencia y la voluntad, iluminado por la gracia.",
          },
        ],
      },
    ],
  },
  {
    id: "les-102",
    moduleId: "mod-002",
    title: "La Trinidad",
    order: 2,
    estimatedMinutes: 12,
    contents: [
      {
        id: "blk-102-1",
        type: "TEXT",
        order: 1,
        title: "Un solo Dios, tres Personas",
        body: "El misterio central de la fe cristiana es la **Santísima Trinidad**: un solo Dios en tres Personas —Padre, Hijo y Espíritu Santo—, distintas entre sí pero de una misma naturaleza divina.",
      },
      {
        id: "blk-102-2",
        type: "TABS",
        order: 2,
        tabs: [
          {
            title: "Padre",
            content:
              "El Padre es la fuente de toda la vida divina. Creador del cielo y de la tierra, nos ama como hijos suyos.",
          },
          {
            title: "Hijo",
            content:
              "El Hijo es el Verbo de Dios hecho carne en Jesucristo. Nos revela al Padre y nos salva por su muerte y resurrección.",
          },
          {
            title: "Espíritu Santo",
            content:
              "El Espíritu Santo es el amor entre el Padre y el Hijo. Nos santifica, nos guía y nos da la fuerza para vivir la fe.",
          },
        ],
      },
    ],
  },

  // ===== Módulo 3: Metodología catequética =====
  {
    id: "les-201",
    moduleId: "mod-003",
    title: "Método ver-juzgar-actuar",
    order: 1,
    estimatedMinutes: 14,
    contents: [
      {
        id: "blk-201-1",
        type: "TEXT",
        order: 1,
        title: "Tres pasos para acompañar",
        body: "El método **ver-juzgar-actuar** es una herramienta pedagógica fundamental en la catequesis latinoamericana. Consiste en:\n\n1. **Ver**: partir de la realidad concreta de las personas.\n2. **Juzgar**: iluminar esa realidad con la Palabra de Dios.\n3. **Actuar**: comprometerse en acciones concretas de transformación.",
      },
      {
        id: "blk-201-2",
        type: "IMAGE",
        order: 2,
        url: "/assets/images/placeholder-course.jpg",
        alt: "Esquema ver-juzgar-actuar",
      },
      {
        id: "blk-201-3",
        type: "VIDEO",
        order: 3,
        title: "Ejemplo práctico del método",
        url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      },
    ],
  },
];
