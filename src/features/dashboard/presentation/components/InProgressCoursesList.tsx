import { BookOpen } from "lucide-react";
import { EmptyState } from "@shared/components/EmptyState";
import { CourseProgressCard } from "./CourseProgressCard";
import type { DashboardCourse } from "../../application/GetDashboardData";
import styles from "./CourseList.module.css";

interface InProgressCoursesListProps {
  courses: DashboardCourse[];
}

export function InProgressCoursesList({ courses }: InProgressCoursesListProps) {
  if (courses.length === 0) {
    return (
      <EmptyState
        icon={<BookOpen size={48} />}
        title="No tienes cursos en progreso"
        description="Explora el catálogo e inscríbete a un curso para empezar."
      />
    );
  }

  return (
    <div className={styles.list}>
      {courses.map((data) => (
        <CourseProgressCard
          key={data.course.id}
          data={data}
          variant="in-progress"
        />
      ))}
    </div>
  );
}
