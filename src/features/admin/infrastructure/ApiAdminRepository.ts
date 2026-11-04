import type {
  AdminRepository,
  AdminStats,
  AdminCourseSummary,
  AdminModuleSummary,
  AdminLessonSummary,
  AdminQuizSummary,
  CreateQuizDto,
  CreateLessonDto,
  AdminLessonDetail,
  CreateModuleDto,
  AdminModuleDetail,
  CreateCourseDto,
  AdminCourseDetail,
  BlockType,
  ContentBlockDetail,
  AdminQuizDetail,
  Section,
} from "@core/ports/AdminRepository";
import { apiClient } from "@shared/api/ApiClient";
import { ENV } from "@shared/config/env";
import { tokenStorage } from "@shared/api/tokenStorage";

// ==========================================
// 1. INTERFACES DE API (Lo que devuelve el backend)
// ==========================================

interface ApiStats {
  totalUsers: number;
  totalStudents: number;
  totalCourses: number;
  publishedCourses: number;
  totalModules: number;
  totalLessons: number;
  totalEnrollments: number;
  completedEnrollments: number;
  totalCertificates: number;
}

interface ApiLessonSummary {
  id: number;
  title: string;
  orderNumber: number;
  estimatedMinutes: number | null;
  contentBlocksCount: number;
}

interface ApiQuizSummary {
  id: number;
  title: string;
  passingScore: number;
  questionCount: number;
}

interface ApiModuleSummary {
  id: number;
  title: string;
  description: string | null;
  orderNumber: number;
  passingScore: number;
  lessonsCount: number;
  lessons: ApiLessonSummary[];
  quiz: ApiQuizSummary | null;
}

interface ApiCourseSummary {
  id: number;
  title: string;
  slug: string;
  shortDescription: string | null;
  status: string;
  imageUrl: string | null;
  createdAt: string;
  sectionId: number | null;
  sectionName: string | null;
  modulesCount: number;
  lessonsCount: number;
  enrollmentsCount: number;
  completedEnrollmentsCount: number;
  certificatesCount: number;
  modules: ApiModuleSummary[];
}

// ==========================================
// 2. MAPPERS (Convertir API a Dominio)
// ==========================================

function mapLesson(l: ApiLessonSummary): AdminLessonSummary {
  return {
    id: String(l.id),
    title: l.title,
    orderNumber: l.orderNumber,
    estimatedMinutes: l.estimatedMinutes,
    contentBlocksCount: l.contentBlocksCount,
  };
}

function mapQuiz(q: ApiQuizSummary): AdminQuizSummary {
  return {
    id: String(q.id),
    title: q.title,
    passingScore: q.passingScore,
    questionCount: q.questionCount,
  };
}

function mapModule(m: ApiModuleSummary): AdminModuleSummary {
  return {
    id: String(m.id),
    title: m.title,
    description: m.description,
    orderNumber: m.orderNumber,
    passingScore: m.passingScore,
    lessonsCount: m.lessonsCount,
    lessons: m.lessons.map(mapLesson),
    quiz: m.quiz ? mapQuiz(m.quiz) : null,
  };
}

function mapCourse(c: ApiCourseSummary): AdminCourseSummary {
  return {
    id: String(c.id),
    title: c.title,
    slug: c.slug,
    shortDescription: c.shortDescription,
    status: c.status as AdminCourseSummary["status"],
    imageUrl: c.imageUrl,
    createdAt: c.createdAt,
    sectionName: c.sectionName,
    modulesCount: c.modulesCount,
    lessonsCount: c.lessonsCount,
    enrollmentsCount: c.enrollmentsCount,
    completedEnrollmentsCount: c.completedEnrollmentsCount,
    certificatesCount: c.certificatesCount,
    modules: c.modules.map(mapModule),
  };
}

// ==========================================
// 3. REPOSITORIO
// ==========================================

export class ApiAdminRepository implements AdminRepository {
  async getStats(): Promise<AdminStats> {
    const res = await apiClient.get<{ stats: ApiStats }>("/admin/stats");
    return res.stats as unknown as AdminStats;
  }

  async getMySections(): Promise<Section[]> {
    const res = await apiClient.get<{ sections: any[] }>("/admin/my-sections");
    return res.sections.map((s) => ({
      id: String(s.id),
      name: s.name,
      slug: s.slug,
    }));
  }

  async getAdminCourses(): Promise<AdminCourseSummary[]> {
    const res = await apiClient.get<{ courses: ApiCourseSummary[] }>(
      "/admin/courses",
    );

    return res.courses.map(mapCourse);
  }

  async getCourseDetail(courseId: string): Promise<AdminCourseDetail> {
    const res = await apiClient.get<{ course: any }>(
      `/admin/courses/${courseId}`,
    );
    return {
      id: String(res.course.id),
      title: res.course.title,
      slug: res.course.slug,
      description: res.course.description,
      shortDescription: res.course.shortDescription,
      imageUrl: res.course.imageUrl,
      status: res.course.status,
      sectionId: String(res.course.sectionId ?? ""),
      createdAt: res.course.createdAt,
    };
  }

  async createCourse(data: CreateCourseDto): Promise<{ id: string }> {
    const res = await apiClient.post<{ id: number }>("/admin/courses", data);
    return { id: String(res.id) };
  }

  async updateCourse(
    courseId: string,
    data: Partial<CreateCourseDto>,
  ): Promise<void> {
    await apiClient.put(`/admin/courses/${courseId}`, data);
  }

  async deleteCourse(courseId: string): Promise<void> {
    await apiClient.delete(`/admin/courses/${courseId}`);
  }

  async publishCourse(courseId: string): Promise<void> {
    await apiClient.post(`/admin/courses/${courseId}/publish`);
  }

  async createModule(
    courseId: string,
    data: CreateModuleDto,
  ): Promise<{ id: string }> {
    const res = await apiClient.post<{ id: number }>(
      `/admin/courses/${courseId}/modules`,
      data,
    );
    return { id: String(res.id) };
  }

  async getModuleDetail(moduleId: string): Promise<AdminModuleDetail> {
    const res = await apiClient.get<{ module: any }>(
      `/admin/modules/${moduleId}`,
    );
    return {
      id: String(res.module.id),
      courseId: String(res.module.courseId),
      title: res.module.title,
      description: res.module.description,
      orderNumber: res.module.orderNumber,
      passingScore: res.module.passingScore,
      hasQuiz: res.module.hasQuiz,
    };
  }

  async updateModule(
    moduleId: string,
    data: Partial<CreateModuleDto>,
  ): Promise<void> {
    await apiClient.put(`/admin/modules/${moduleId}`, data);
  }

  async deleteModule(moduleId: string): Promise<void> {
    await apiClient.delete(`/admin/modules/${moduleId}`);
  }

  async reorderModules(courseId: string, orderedIds: string[]): Promise<void> {
    await apiClient.put(`/admin/courses/${courseId}/modules/reorder`, {
      orderedIds: orderedIds.map(Number),
    });
  }

  async createLesson(
    moduleId: string,
    data: CreateLessonDto,
  ): Promise<{ id: string }> {
    const res = await apiClient.post<{ id: number }>(
      `/admin/modules/${moduleId}/lessons`,
      data,
    );
    return { id: String(res.id) };
  }

  async getLessonDetail(lessonId: string): Promise<AdminLessonDetail> {
    const res = await apiClient.get<{ lesson: any }>(
      `/admin/lessons/${lessonId}`,
    );
    return {
      id: String(res.lesson.id),
      moduleId: String(res.lesson.moduleId),
      courseId: String(res.lesson.courseId),
      title: res.lesson.title,
      description: res.lesson.description,
      orderNumber: res.lesson.orderNumber,
      estimatedMinutes: res.lesson.estimatedMinutes,
    };
  }

  async updateLesson(
    lessonId: string,
    data: Partial<CreateLessonDto>,
  ): Promise<void> {
    await apiClient.put(`/admin/lessons/${lessonId}`, data);
  }

  async deleteLesson(lessonId: string): Promise<void> {
    await apiClient.delete(`/admin/lessons/${lessonId}`);
  }

  async createQuiz(
    moduleId: string,
    data: CreateQuizDto,
  ): Promise<{ id: string }> {
    const res = await apiClient.post<{ id: number }>(
      `/admin/modules/${moduleId}/quiz`,
      data,
    );
    return { id: String(res.id) };
  }

  async deleteQuiz(quizId: string): Promise<void> {
    await apiClient.delete(`/admin/quizzes/${quizId}`);
  }

  async getLessonBlocks(lessonId: string): Promise<ContentBlockDetail[]> {
    const res = await apiClient.get<{ blocks: any[] }>(
      `/admin/lessons/${lessonId}/blocks`,
    );
    return res.blocks.map((b) => ({
      id: String(b.id),
      lessonId: String(b.lessonId),
      blockType: b.blockType,
      orderNumber: b.orderNumber,
      isRequired: b.isRequired,
      text: b.text,
      media: b.media,
      flashcards: b.flashcards,
      tabs: b.tabs,
    }));
  }

  async createBlock(
    lessonId: string,
    blockType: BlockType,
    orderNumber?: number,
  ) {
    const res = await apiClient.post<{ id: number }>(
      `/admin/lessons/${lessonId}/blocks`,
      { blockType, orderNumber },
    );
    return { id: String(res.id) };
  }

  async deleteBlock(blockId: string): Promise<void> {
    await apiClient.delete(`/admin/blocks/${blockId}`);
  }

  async reorderBlocks(lessonId: string, orderedIds: string[]): Promise<void> {
    await apiClient.put(`/admin/lessons/${lessonId}/blocks/reorder`, {
      orderedIds: orderedIds.map(Number),
    });
  }

  async updateTextBlock(
    blockId: string,
    data: { title?: string; body: string },
  ) {
    await apiClient.put(`/admin/blocks/${blockId}/text`, data);
  }

  async updateMediaBlock(blockId: string, data: any) {
    await apiClient.put(`/admin/blocks/${blockId}/media`, data);
  }

  async updateFlashcardsBlock(blockId: string, data: any) {
    await apiClient.put(`/admin/blocks/${blockId}/flashcards`, data);
  }

  async updateTabsBlock(blockId: string, data: any) {
    await apiClient.put(`/admin/blocks/${blockId}/tabs`, data);
  }

  async getAdminQuiz(moduleId: string): Promise<AdminQuizDetail> {
    const res = await apiClient.get<{ quiz: any }>(
      `/admin/modules/${moduleId}/quiz`,
    );
    return {
      id: String(res.quiz.id),
      moduleId: String(res.quiz.moduleId),
      title: res.quiz.title,
      description: res.quiz.description,
      passingScore: res.quiz.passingScore,
      maxAttempts: res.quiz.maxAttempts,
      shuffleQuestions: res.quiz.shuffleQuestions,
      questions: res.quiz.questions.map((q: any) => ({
        id: String(q.id),
        questionText: q.questionText,
        questionType: q.questionType,
        points: q.points,
        explanation: q.explanation,
        orderNumber: q.orderNumber,
        options: q.options.map((o: any) => ({
          id: String(o.id),
          optionText: o.optionText,
          isCorrect: o.isCorrect,
          orderNumber: o.orderNumber,
        })),
      })),
    };
  }

  async updateQuiz(quizId: string, data: any): Promise<void> {
    await apiClient.put(`/admin/quizzes/${quizId}`, data);
  }

  async createQuestion(quizId: string, data: any): Promise<{ id: string }> {
    const res = await apiClient.post<{ id: number }>(
      `/admin/quizzes/${quizId}/questions`,
      data,
    );
    return { id: String(res.id) };
  }

  async updateQuestion(questionId: string, data: any): Promise<void> {
    await apiClient.put(`/admin/questions/${questionId}`, data);
  }

  async deleteQuestion(questionId: string): Promise<void> {
    await apiClient.delete(`/admin/questions/${questionId}`);
  }

  async reorderQuestions(quizId: string, orderedIds: string[]): Promise<void> {
    await apiClient.put(`/admin/quizzes/${quizId}/questions/reorder`, {
      orderedIds: orderedIds.map(Number),
    });
  }

  async createOption(questionId: string, data: any): Promise<{ id: string }> {
    const res = await apiClient.post<{ id: number }>(
      `/admin/questions/${questionId}/options`,
      data,
    );
    return { id: String(res.id) };
  }

  async updateOption(optionId: string, data: any): Promise<void> {
    await apiClient.put(`/admin/options/${optionId}`, data);
  }

  async deleteOption(optionId: string): Promise<void> {
    await apiClient.delete(`/admin/options/${optionId}`);
  }

  async uploadFile(file: File): Promise<{
    url: string;
    filename: string;
    mimetype: string;
    size: number;
  }> {
    const formData = new FormData();
    formData.append("file", file);

    const token = tokenStorage.getToken();
    const response = await fetch(`${ENV.API_URL}/admin/upload`, {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      body: formData,
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new Error(data.message ?? `Error ${response.status}`);
    }

    return response.json();
  }
}

export const apiAdminRepository = new ApiAdminRepository();
