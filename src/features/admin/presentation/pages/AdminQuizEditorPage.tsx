import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Plus } from "lucide-react";
import { Spinner } from "@shared/components/Spinner";
import { Button } from "@shared/components/Button";
import { Input } from "@shared/components/Input";
import { Modal } from "@shared/components/Modal";
import { apiAdminRepository } from "../../infrastructure/ApiAdminRepository";
import { buildRoute } from "@shared/constants/routes";
import type {
  AdminQuizDetail,
  AdminQuestionType,
} from "@core/ports/AdminRepository";
import { QuizConfigCard } from "../components/quiz/QuizConfigCard";
import { QuestionEditor } from "../components/quiz/QuestionEditor";
import styles from "./AdminQuizEditorPage.module.css";

export function AdminQuizEditorPage() {
  const { courseId, moduleId } = useParams<{
    courseId: string;
    moduleId: string;
  }>();

  const [quiz, setQuiz] = useState<AdminQuizDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [showAddQuestion, setShowAddQuestion] = useState(false);
  const [newQuestionText, setNewQuestionText] = useState("");
  const [newQuestionType, setNewQuestionType] =
    useState<AdminQuestionType>("MULTIPLE_CHOICE");
  const [isCreatingQuestion, setIsCreatingQuestion] = useState(false);

  const load = async () => {
    if (!moduleId) return;
    setError(null);
    try {
      const result = await apiAdminRepository.getAdminQuiz(moduleId);
      setQuiz(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moduleId]);

  const handleCreateQuestion = async () => {
    if (!quiz || !newQuestionText.trim()) return;
    setIsCreatingQuestion(true);
    try {
      await apiAdminRepository.createQuestion(quiz.id, {
        questionText: newQuestionText.trim(),
        questionType: newQuestionType,
      });
      setShowAddQuestion(false);
      setNewQuestionText("");
      setNewQuestionType("MULTIPLE_CHOICE");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error");
    } finally {
      setIsCreatingQuestion(false);
    }
  };

  const handleReorder = async (index: number, direction: "up" | "down") => {
    if (!quiz) return;
    const newQuestions = [...quiz.questions];
    const target = direction === "up" ? index - 1 : index + 1;
    if (target < 0 || target >= newQuestions.length) return;

    [newQuestions[index], newQuestions[target]] = [
      newQuestions[target],
      newQuestions[index],
    ];

    setQuiz({ ...quiz, questions: newQuestions });

    try {
      await apiAdminRepository.reorderQuestions(
        quiz.id,
        newQuestions.map((q) => q.id),
      );
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error");
    }
  };

  if (isLoading) {
    return (
      <div className={styles.loadingWrapper}>
        <Spinner size="lg" label="Cargando quiz..." />
      </div>
    );
  }

  if (error || !quiz || !courseId) {
    return (
      <div className={styles.page}>
        <div className={styles.breadcrumb}>
          <Link to={buildRoute.adminCourseModules(courseId ?? "")}>
            <ArrowLeft size={16} /> Volver al curso
          </Link>
        </div>
        <p className={styles.error}>{error ?? "Quiz no encontrado"}</p>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link to={buildRoute.adminCourseModules(courseId)}>
          <ArrowLeft size={16} /> Volver al curso
        </Link>
      </div>

      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>{quiz.title}</h1>
          <p className={styles.subtitle}>
            {quiz.questions.length} pregunta
            {quiz.questions.length !== 1 ? "s" : ""}
          </p>
        </div>
      </header>

      <QuizConfigCard quiz={quiz} onSaved={load} />

      <section className={styles.questionsSection}>
        <header className={styles.questionsHeader}>
          <h2 className={styles.sectionTitle}>Preguntas</h2>
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus size={14} />}
            onClick={() => setShowAddQuestion(true)}
          >
            Nueva pregunta
          </Button>
        </header>

        {quiz.questions.length === 0 ? (
          <div className={styles.emptyState}>
            <p>Este quiz aún no tiene preguntas.</p>
            <p className={styles.hint}>
              Haz click en "Nueva pregunta" para empezar.
            </p>
          </div>
        ) : (
          <div className={styles.questionsList}>
            {quiz.questions.map((q, index) => (
              <QuestionEditor
                key={q.id}
                question={q}
                index={index}
                total={quiz.questions.length}
                onRefresh={load}
                onMoveUp={() => handleReorder(index, "up")}
                onMoveDown={() => handleReorder(index, "down")}
              />
            ))}
          </div>
        )}
      </section>

      <Modal
        isOpen={showAddQuestion}
        onClose={() => setShowAddQuestion(false)}
        title="Nueva pregunta"
      >
        <div className={styles.modalForm}>
          <div className={styles.field}>
            <label className={styles.label}>Enunciado</label>
            <textarea
              className={styles.textarea}
              value={newQuestionText}
              onChange={(e) => setNewQuestionText(e.target.value)}
              rows={3}
              autoFocus
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Tipo</label>
            <select
              className={styles.select}
              value={newQuestionType}
              onChange={(e) =>
                setNewQuestionType(e.target.value as AdminQuestionType)
              }
            >
              <option value="MULTIPLE_CHOICE">Opción múltiple</option>
              <option value="TRUE_FALSE">Verdadero / Falso</option>
              <option value="MULTIPLE_SELECT">Selección múltiple</option>
            </select>
          </div>

          <div className={styles.modalActions}>
            <Button variant="ghost" onClick={() => setShowAddQuestion(false)}>
              Cancelar
            </Button>
            <Button
              variant="primary"
              onClick={handleCreateQuestion}
              isLoading={isCreatingQuestion}
              disabled={!newQuestionText.trim()}
            >
              Crear pregunta
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
