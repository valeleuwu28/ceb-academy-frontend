import { Route, Routes } from "react-router-dom";
import { ROUTES } from "@shared/constants/routes";
import { ProtectedRoute } from "@features/auth/presentation/guards/ProtectedRoute";
import { PublicRoute } from "@features/auth/presentation/guards/PublicRoute";
import { MainLayout } from "@shared/layouts/MainLayout";
import { AuthLayout } from "@shared/layouts/AuthLayout";
import { LandingPage } from "@features/landing/presentation/pages/LandingPage";
import { LoginPage } from "@features/auth/presentation/pages/LoginPage";
import { DashboardPage } from "@features/dashboard/presentation/pages/DashboardPage";
import { CoursesPage } from "@features/courses/presentation/pages/CoursesPage";
import { MyCoursesPage } from "@features/courses/presentation/pages/MyCoursesPage";
import { CourseDetailPage } from "@features/courses/presentation/pages/CourseDetailPage";
import { LessonPage } from "@features/lessons/presentation/pages/LessonPage";
import { QuizPage } from "@features/quiz/presentation/pages/QuizPage";
import { CertificatesPage } from "@features/certificates/presentation/pages/CertificatesPage";
import { CertificatePage } from "@features/certificates/presentation/pages/CertificatePage";
import { NotFoundPage } from "@shared/components/EmptyState/NotFoundPage";
import { RegisterPage } from "@features/auth/presentation/pages/RegisterPage";
import { AdminRoute } from "@features/admin/presentation/guards/AdminRoute";
import { AdminLayout } from "@features/admin/presentation/layouts/AdminLayout";
import { AdminDashboardPage } from "@features/admin/presentation/pages/AdminDashboardPage";
import { AdminCoursesPage } from "@features/admin/presentation/pages/AdminCoursesPage";
import { AdminCourseEditorPage } from "@features/admin/presentation/pages/AdminCourseEditorPage";
import { AdminCourseModulesPage } from "@features/admin/presentation/pages/AdminCourseModulesPage";
import { AdminModuleEditorPage } from "@features/admin/presentation/pages/AdminModuleEditorPage";
import { AdminLessonEditorPage } from "@features/admin/presentation/pages/AdminLessonEditorPage";
import { AdminQuizEditorPage } from "@features/admin/presentation/pages/AdminQuizEditorPage";
export function AppRouter() {
  return (
    <Routes>
      {/* Landing público */}
      <Route path={ROUTES.HOME} element={<LandingPage />} />

      {/* Rutas públicas de auth */}
      <Route element={<PublicRoute />}>
        <Route element={<AuthLayout />}>
          <Route path={ROUTES.LOGIN} element={<LoginPage />} />
          <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
        </Route>
      </Route>

      {/* Rutas protegidas */}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
          <Route path={ROUTES.COURSES} element={<CoursesPage />} />
          <Route path={ROUTES.MY_COURSES} element={<MyCoursesPage />} />
          <Route path={ROUTES.COURSE_DETAIL} element={<CourseDetailPage />} />
          <Route path={ROUTES.LESSON} element={<LessonPage />} />
          <Route path={ROUTES.MODULE_QUIZ} element={<QuizPage />} />
          <Route path={ROUTES.CERTIFICATES} element={<CertificatesPage />} />
          <Route
            path={ROUTES.CERTIFICATE_DETAIL}
            element={<CertificatePage />}
          />
        </Route>
      </Route>
      <Route element={<AdminRoute />}>
        <Route element={<AdminLayout />}>
          <Route
            path={ROUTES.ADMIN_DASHBOARD}
            element={<AdminDashboardPage />}
          />
          <Route path={ROUTES.ADMIN_COURSES} element={<AdminCoursesPage />} />
          <Route
            path={ROUTES.ADMIN_DASHBOARD}
            element={<AdminDashboardPage />}
          />
          <Route path={ROUTES.ADMIN_COURSES} element={<AdminCoursesPage />} />
          <Route
            path={ROUTES.ADMIN_COURSE_NEW}
            element={<AdminCourseEditorPage />}
          />
          <Route
            path={ROUTES.ADMIN_COURSE_EDIT}
            element={<AdminCourseEditorPage />}
          />
          <Route
            path={ROUTES.ADMIN_COURSE_MODULES}
            element={<AdminCourseModulesPage />}
          />
          <Route
            path={ROUTES.ADMIN_MODULE_EDIT}
            element={<AdminModuleEditorPage />}
          />
          <Route
            path={ROUTES.ADMIN_LESSON_EDIT}
            element={<AdminLessonEditorPage />}
          />
          <Route
            path={ROUTES.ADMIN_QUIZ_EDIT}
            element={<AdminQuizEditorPage />}
          />
        </Route>
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
