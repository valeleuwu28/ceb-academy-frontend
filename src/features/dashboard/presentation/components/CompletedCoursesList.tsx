import { Award } from "lucide-react";
import { EmptyState } from "@shared/components/EmptyState";
import { CourseProgressCard } from "./CourseProgressCard";
import type { DashboardCourse } from "../../application/GetDashboardData";
import styles from "./CourseList.module.css";

interface CompletedCoursesListProps {
  courses: DashboardCourse[];
}

export function CompletedCoursesList({ courses }: CompletedCoursesListProps) {
  if (courses.length === 0) {
    return (
      <EmptyState
        icon={<Award size={48} />}
        title="Aún no has completado cursos"
        description="Cuando termines un curso aparecerá aquí con su certificado."
      />
    );
  }

  return (
    <div className={styles.list}>
      {courses.map((data) => (
        <CourseProgressCard
          key={data.course.id}
          data={data}
          variant="completed"
        />
      ))}
    </div>
  );
}
