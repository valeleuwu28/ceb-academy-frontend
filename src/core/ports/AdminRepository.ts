export interface AdminStats {
  totalUsers: number;
  totalStudents: number;
  totalCourses: number;
  publishedCourses: number;
  draftCourses: number;
  completionRate: number;
  certificatesIssued: number;
  quizzesPassedRate: number;
  monthlyEnrollments: { month: string; count: number }[];
  recentActivity: {
    id: string;
    student: string;
    action: string;
    course: string;
    date: string;
  }[];
  latestDraft: { id: string; title: string; updatedAt: string } | null;
  sectionStats: { name: string; count: number }[];
}

export interface AdminLessonSummary {
  id: string;
  title: string;
  orderNumber: number;
  estimatedMinutes: number | null;
  contentBlocksCount: number;
}

export interface AdminQuizSummary {
  id: string;
  title: string;
  passingScore: number;
  questionCount: number;
}

export interface AdminModuleSummary {
  id: string;
  title: string;
  description: string | null;
  orderNumber: number;
  passingScore: number;
  lessonsCount: number;
  lessons: AdminLessonSummary[];
  quiz: AdminQuizSummary | null;
}

export interface AdminCourseSummary {
  id: string;
  title: string;
  slug: string;
  shortDescription: string | null;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  imageUrl: string | null;
  createdAt: string;
  modulesCount: number;
  lessonsCount: number;
  enrollmentsCount: number;
  completedEnrollmentsCount: number;
  certificatesCount: number;
  sectionName: string | null;
  modules: AdminModuleSummary[];
}

export interface AdminRepository {
  getStats(): Promise<AdminStats>;
  getMySections(): Promise<Section[]>;
  getAdminCourses(): Promise<AdminCourseSummary[]>;
}
export interface AdminCourseDetail {
  sectionId: string;
  id: string;
  title: string;
  slug: string;
  description: string | null;
  shortDescription: string | null;
  imageUrl: string | null;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  createdAt: string;
}

export interface AdminModuleDetail {
  id: string;
  courseId: string;
  title: string;
  description: string | null;
  orderNumber: number;
  passingScore: number;
  hasQuiz: boolean;
}

export interface AdminLessonDetail {
  id: string;
  moduleId: string;
  courseId: string;
  title: string;
  description: string | null;
  orderNumber: number;
  estimatedMinutes: number | null;
}

export interface CreateCourseDto {
  title: string;
  slug?: string;
  sectionId: number;
  description?: string;
  shortDescription?: string;
  imageUrl?: string;
  status?: "DRAFT" | "PUBLISHED" | "ARCHIVED";
}

export interface CreateModuleDto {
  title: string;
  description?: string;
  passingScore?: number;
}

export interface CreateLessonDto {
  title: string;
  description?: string;
  estimatedMinutes?: number;
}

export interface CreateQuizDto {
  title: string;
  description?: string;
  passingScore?: number;
}
export type BlockType =
  | "TEXT"
  | "IMAGE"
  | "VIDEO"
  | "AUDIO"
  | "PDF"
  | "FLASHCARD"
  | "TABS";

export interface TextBlockData {
  title: string | null;
  body: string;
  locale: string;
}

export interface MediaBlockData {
  mediaType: "IMAGE" | "VIDEO" | "AUDIO" | "PDF";
  title: string | null;
  description: string | null;
  fileUrl: string;
  mimeType: string | null;
  thumbnailUrl: string | null;
  durationSeconds: number | null;
}

export interface FlashcardItem {
  frontText: string;
  backText: string;
  orderNumber: number;
}

export interface TabItem {
  tabTitle: string;
  tabContent: string;
  orderNumber: number;
}

export interface FlashcardsBlockData {
  title: string | null;
  items: FlashcardItem[];
}

export interface TabsBlockData {
  title: string | null;
  items: TabItem[];
}

export interface ContentBlockDetail {
  id: string;
  lessonId: string;
  blockType: BlockType;
  orderNumber: number;
  isRequired: boolean;
  text?: TextBlockData;
  media?: MediaBlockData;
  flashcards?: FlashcardsBlockData;
  tabs?: TabsBlockData;
}
export type AdminQuestionType =
  | "MULTIPLE_CHOICE"
  | "TRUE_FALSE"
  | "MULTIPLE_SELECT";

export interface AdminQuizOption {
  id: string;
  optionText: string;
  isCorrect: boolean;
  orderNumber: number;
}

export interface AdminQuizQuestion {
  id: string;
  questionText: string;
  questionType: AdminQuestionType;
  points: number;
  explanation: string | null;
  orderNumber: number;
  options: AdminQuizOption[];
}

export interface AdminQuizDetail {
  id: string;
  moduleId: string;
  title: string;
  description: string | null;
  passingScore: number;
  maxAttempts: number | null;
  shuffleQuestions: boolean;
  questions: AdminQuizQuestion[];
}
export interface Section {
  id: string;
  name: string;
  slug: string;
}
export interface AdminRepository {
  getStats(): Promise<AdminStats>;
  getAdminCourses(): Promise<AdminCourseSummary[]>;

  getCourseDetail(courseId: string): Promise<AdminCourseDetail>;
  createCourse(data: CreateCourseDto): Promise<{ id: string }>;
  updateCourse(courseId: string, data: Partial<CreateCourseDto>): Promise<void>;
  deleteCourse(courseId: string): Promise<void>;
  publishCourse(courseId: string): Promise<void>;

  createModule(
    courseId: string,
    data: CreateModuleDto,
  ): Promise<{ id: string }>;
  getModuleDetail(moduleId: string): Promise<AdminModuleDetail>;
  updateModule(moduleId: string, data: Partial<CreateModuleDto>): Promise<void>;
  deleteModule(moduleId: string): Promise<void>;
  reorderModules(courseId: string, orderedIds: string[]): Promise<void>;

  createLesson(
    moduleId: string,
    data: CreateLessonDto,
  ): Promise<{ id: string }>;
  getLessonDetail(lessonId: string): Promise<AdminLessonDetail>;
  updateLesson(lessonId: string, data: Partial<CreateLessonDto>): Promise<void>;
  deleteLesson(lessonId: string): Promise<void>;

  createQuiz(moduleId: string, data: CreateQuizDto): Promise<{ id: string }>;
  deleteQuiz(quizId: string): Promise<void>;
  getLessonBlocks(lessonId: string): Promise<ContentBlockDetail[]>;
  createBlock(
    lessonId: string,
    blockType: BlockType,
    orderNumber?: number,
  ): Promise<{ id: string }>;
  deleteBlock(blockId: string): Promise<void>;
  reorderBlocks(lessonId: string, orderedIds: string[]): Promise<void>;

  updateTextBlock(
    blockId: string,
    data: { title?: string; body: string },
  ): Promise<void>;
  updateMediaBlock(
    blockId: string,
    data: {
      mediaType: "IMAGE" | "VIDEO" | "AUDIO" | "PDF";
      title?: string;
      description?: string;
      fileUrl: string;
      thumbnailUrl?: string;
    },
  ): Promise<void>;
  updateFlashcardsBlock(
    blockId: string,
    data: {
      title?: string;
      items: Array<{ frontText: string; backText: string }>;
    },
  ): Promise<void>;
  updateTabsBlock(
    blockId: string,
    data: {
      title?: string;
      items: Array<{ tabTitle: string; tabContent: string }>;
    },
  ): Promise<void>;
  getAdminQuiz(moduleId: string): Promise<AdminQuizDetail>;
  updateQuiz(
    quizId: string,
    data: {
      title?: string;
      description?: string;
      passingScore?: number;
      maxAttempts?: number | null;
      shuffleQuestions?: boolean;
    },
  ): Promise<void>;

  createQuestion(
    quizId: string,
    data: {
      questionText: string;
      questionType: AdminQuestionType;
      points?: number;
      explanation?: string;
    },
  ): Promise<{ id: string }>;
  updateQuestion(
    questionId: string,
    data: {
      questionText?: string;
      questionType?: AdminQuestionType;
      points?: number;
      explanation?: string;
    },
  ): Promise<void>;
  deleteQuestion(questionId: string): Promise<void>;
  reorderQuestions(quizId: string, orderedIds: string[]): Promise<void>;

  createOption(
    questionId: string,
    data: {
      optionText: string;
      isCorrect?: boolean;
    },
  ): Promise<{ id: string }>;
  updateOption(
    optionId: string,
    data: {
      optionText?: string;
      isCorrect?: boolean;
    },
  ): Promise<void>;
  deleteOption(optionId: string): Promise<void>;
}
