import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PlayCircle, CheckCircle2, LogIn } from "lucide-react";
import { Button } from "@shared/components/Button";
import { useAuth } from "@shared/hooks/useAuth";
import { buildRoute } from "@shared/constants/routes";
import { progressRepository } from "@shared/repositories";
import type { Enrollment } from "@core/domain/entities/Enrollment";
import type { Course } from "@core/domain/entities/Course";

interface CourseEnrollButtonProps {
  course: Course;
  enrollment: Enrollment | null;
  onEnrolled: (enrollment: Enrollment) => void;
}

export function CourseEnrollButton({
  course,
  enrollment,
  onEnrolled,
}: CourseEnrollButtonProps) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  if (!user) return null;

  const handleEnroll = async () => {
    setIsLoading(true);
    try {
      console.log("[Enroll] Iniciando inscripción al curso:", course.id);
      const result = await progressRepository.enrollInCourse(course.id);
      console.log("[Enroll] Inscripción exitosa:", result);
      onEnrolled(result);
    } catch (err) {
      console.error("[Enroll] Error:", err);
      alert(
        `Error al inscribirse: ${
          err instanceof Error ? err.message : "desconocido"
        }`,
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleContinue = () => {
    const firstLesson = course.modules?.[0]?.lessons?.[0];
    if (firstLesson) {
      navigate(buildRoute.lesson(course.id, firstLesson.id));
    } else {
      navigate(buildRoute.courseDetail(course.id));
    }
  };

  if (enrollment?.status === "COMPLETED") {
    return (
      <Button
        variant="outline"
        size="lg"
        leftIcon={<CheckCircle2 size={18} />}
        disabled
      >
        Curso completado
      </Button>
    );
  }

  if (enrollment) {
    return (
      <Button
        variant="primary"
        size="lg"
        leftIcon={<PlayCircle size={18} />}
        onClick={handleContinue}
      >
        Continuar curso
      </Button>
    );
  }

  return (
    <Button
      variant="primary"
      size="lg"
      leftIcon={<LogIn size={18} />}
      onClick={handleEnroll}
      isLoading={isLoading}
    >
      {isLoading ? "Inscribiendo..." : "Inscribirme al curso"}
    </Button>
  );
}
