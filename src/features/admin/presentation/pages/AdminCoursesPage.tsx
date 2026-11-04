import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Plus, Search } from "lucide-react";
import { Button } from "@shared/components/Button";
import { Spinner } from "@shared/components/Spinner";
import { EmptyState } from "@shared/components/EmptyState";
import { apiAdminRepository } from "../../infrastructure/ApiAdminRepository";
import { AdminCourseCard } from "../components/AdminCourseCard";
import { ROUTES } from "@shared/constants/routes";
import type { AdminCourseSummary } from "@core/ports/AdminRepository";
import styles from "./AdminCoursesPage.module.css";

type FilterTab = "all" | "published" | "draft";

export function AdminCoursesPage() {
  const [courses, setCourses] = useState<AdminCourseSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<FilterTab>("all");

  const load = async () => {
    setIsLoading(true);
    try {
      const result = await apiAdminRepository.getAdminCourses();
      setCourses(result);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // Filtrado lógico
  const filteredCourses = useMemo(() => {
    return courses.filter((c) => {
      // 1. Filtro de Tabs
      if (activeTab === "published" && c.status !== "PUBLISHED") return false;
      if (activeTab === "draft" && c.status !== "DRAFT") return false;

      // 2. Filtro de búsqueda
      if (searchQuery) {
        return c.title.toLowerCase().includes(searchQuery.toLowerCase());
      }
      return true;
    });
  }, [courses, activeTab, searchQuery]);

  const counts = {
    all: courses.length,
    published: courses.filter((c) => c.status === "PUBLISHED").length,
    draft: courses.filter((c) => c.status === "DRAFT").length,
  };

  if (isLoading) {
    return (
      <div className={styles.loadingWrapper}>
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.kicker}>ADMINISTRACIÓN / CURSOS</p>
          <h1 className={styles.title}>Contenidos que abren caminos</h1>
          <p className={styles.subtitle}>
            Organiza, revisa y publica las propuestas de formación.
          </p>
        </div>
        <Link to={ROUTES.ADMIN_COURSE_NEW}>
          <Button variant="primary" className={styles.newBtn}>
            Nuevo curso
          </Button>
        </Link>
      </header>

      <div className={styles.searchSection}>
        <div className={styles.searchWrapper}>
          <Search size={20} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Buscar cursos por título"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
        </div>
      </div>

      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${activeTab === "all" ? styles.tabActive : ""}`}
          onClick={() => setActiveTab("all")}
        >
          Todos ({counts.all})
        </button>
        <button
          className={`${styles.tab} ${activeTab === "published" ? styles.tabActive : ""}`}
          onClick={() => setActiveTab("published")}
        >
          Publicados ({counts.published})
        </button>
        <button
          className={`${styles.tab} ${activeTab === "draft" ? styles.tabActive : ""}`}
          onClick={() => setActiveTab("draft")}
        >
          Borradores ({counts.draft})
        </button>
      </div>

      {filteredCourses.length === 0 ? (
        <EmptyState
          title="No hay cursos"
          description="No encontramos cursos que coincidan con tu búsqueda."
        />
      ) : (
        <div className={styles.list}>
          {filteredCourses.map((course) => (
            <AdminCourseCard key={course.id} course={course} onRefresh={load} />
          ))}
        </div>
      )}
    </div>
  );
}
