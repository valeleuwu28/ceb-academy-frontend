import { useEffect, useState, useMemo } from "react";
import { Library, Search } from "lucide-react";
import { Spinner } from "@shared/components/Spinner";
import { EmptyState } from "@shared/components/EmptyState";
import { CourseCard } from "../components/CourseCard";
import { courseRepository } from "@shared/repositories";
import { apiClient } from "@shared/api/ApiClient"; // Para traer las secciones
import type { Course } from "@core/domain/entities/Course";
import styles from "./CoursesPage.module.css";
import { cn } from "@shared/utils/cn";

interface Section {
  id: string;
  name: string;
  slug: string;
}

export function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [sections, setSections] = useState<Section[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Estados de filtros
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSectionId, setActiveSectionId] = useState<string>("all");

  useEffect(() => {
    let cancelled = false;

    Promise.all([
      courseRepository.getAvailableCourses(),
      apiClient.get<{ sections: any[] }>("/courses/sections", { auth: false }),
    ])
      .then(([coursesResult, sectionsResult]) => {
        if (cancelled) return;
        setCourses(coursesResult);
        setSections(
          sectionsResult.sections.map((s) => ({
            id: String(s.id),
            name: s.name,
            slug: s.slug,
          })),
        );
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Lógica de filtrado local (búsqueda + sección)
  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      // 1. Filtro por sección
      const matchesSection =
        activeSectionId === "all" ? true : course.sectionId === activeSectionId;

      // 2. Filtro por buscador (título o descripción)
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        course.title.toLowerCase().includes(searchLower) ||
        course.shortDescription?.toLowerCase().includes(searchLower);

      return matchesSection && matchesSearch;
    });
  }, [courses, activeSectionId, searchQuery]);

  if (isLoading) {
    return (
      <div className={styles.loadingWrapper}>
        <Spinner size="lg" label="Cargando catálogo..." />
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Catálogo de cursos</h1>
        <p className={styles.subtitle}>
          Explora los cursos disponibles y comienza tu formación.
        </p>
      </header>

      {/* --- BARRA DE FILTROS --- */}
      <div className={styles.filtersSection}>
        <div className={styles.searchBar}>
          <Search size={18} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Buscar por título o tema..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
        </div>
      </div>

      {/* --- TABS DE SECCIONES --- */}
      <div className={styles.tabs}>
        <button
          className={cn(
            styles.tab,
            activeSectionId === "all" && styles.tabActive,
          )}
          onClick={() => setActiveSectionId("all")}
        >
          Todos
        </button>
        {sections.map((section) => (
          <button
            key={section.id}
            className={cn(
              styles.tab,
              activeSectionId === section.id && styles.tabActive,
            )}
            onClick={() => setActiveSectionId(section.id)}
          >
            {section.name}
          </button>
        ))}
      </div>

      <div className={styles.resultsInfo}>
        {filteredCourses.length} curso{filteredCourses.length !== 1 ? "s" : ""}{" "}
        disponible{filteredCourses.length !== 1 ? "s" : ""}
      </div>

      {/* --- GRILLA DE CURSOS --- */}
      {filteredCourses.length === 0 ? (
        <EmptyState
          icon={<Library size={48} />}
          title="No encontramos cursos"
          description="Intenta con otros términos de búsqueda o selecciona otra sección."
        />
      ) : (
        <div className={styles.grid}>
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
