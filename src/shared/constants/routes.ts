export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",

  DASHBOARD: "/dashboard",
  COURSES: "/courses",
  MY_COURSES: "/my-courses",
  COURSE_DETAIL: "/courses/:courseId",
  LESSON: "/courses/:courseId/lessons/:lessonId",
  MODULE_QUIZ: "/courses/:courseId/modules/:moduleId/quiz",
  CERTIFICATES: "/certificates",
  CERTIFICATE_DETAIL: "/certificates/:certificateId",

  // ===================
  // ADMIN
  // ===================
  ADMIN_DASHBOARD: "/admin",
  ADMIN_COURSES: "/admin/courses",
  ADMIN_COURSE_NEW: "/admin/courses/new",
  ADMIN_COURSE_EDIT: "/admin/courses/:courseId/edit",
  ADMIN_COURSE_MODULES: "/admin/courses/:courseId/modules",
  ADMIN_MODULE_EDIT: "/admin/courses/:courseId/modules/:moduleId/edit",
  ADMIN_LESSON_EDIT:
    "/admin/courses/:courseId/modules/:moduleId/lessons/:lessonId/edit",
  ADMIN_QUIZ_EDIT: "/admin/courses/:courseId/modules/:moduleId/quiz",
} as const;

export const buildRoute = {
  courseDetail: (courseId: string) => `/courses/${courseId}`,
  lesson: (courseId: string, lessonId: string) =>
    `/courses/${courseId}/lessons/${lessonId}`,
  moduleQuiz: (courseId: string, moduleId: string) =>
    `/courses/${courseId}/modules/${moduleId}/quiz`,
  certificateDetail: (certificateId: string) =>
    `/certificates/${certificateId}`,

  // Admin
  adminCourseEdit: (courseId: string) => `/admin/courses/${courseId}/edit`,
  adminCourseModules: (courseId: string) =>
    `/admin/courses/${courseId}/modules`,
  adminModuleEdit: (courseId: string, moduleId: string) =>
    `/admin/courses/${courseId}/modules/${moduleId}/edit`,
  adminLessonEdit: (courseId: string, moduleId: string, lessonId: string) =>
    `/admin/courses/${courseId}/modules/${moduleId}/lessons/${lessonId}/edit`,
  adminQuizEdit: (courseId: string, moduleId: string) =>
    `/admin/courses/${courseId}/modules/${moduleId}/quiz`,
};
