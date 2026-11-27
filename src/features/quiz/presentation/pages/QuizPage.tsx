import { useEffect, useState } from "react";
import { useParams, Navigate, useNavigate } from "react-router-dom";
import { Spinner } from "@shared/components/Spinner";
import { Button } from "@shared/components/Button";
import { ROUTES, buildRoute } from "@shared/constants/routes";
import { QuizHeader } from "../components/QuizHeader";
import { QuizProgress } from "../components/QuizProgress";
import { QuizQuestion } from "../components/QuizQuestion";
import { QuizResult } from "../components/QuizResult";
import { quizRepository } from "@shared/repositories";
import type {
  Quiz,
  QuizResult as QuizResultType,
} from "@core/domain/entities/Quiz";
import styles from "./QuizPage.module.css";

type Phase = "loading" | "answering" | "submitting" | "result" | "blocked";

export function QuizPage() {
  const { courseId, moduleId } = useParams<{
    courseId: string;
    moduleId: string;
  }>();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | null>>({});
  const [phase, setPhase] = useState<Phase>("loading");
  const [result, setResult] = useState<QuizResultType | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!moduleId) return;
    let cancelled = false;
    setPhase("loading");
    setCurrentIndex(0);
    setAnswers({});
    setResult(null);
    setError(null);

    quizRepository
      .getQuizByModule(moduleId)
      .then((q) => {
        if (cancelled) return;
        setQuiz(q);
        setPhase("answering");
      })
      .catch((err) => {
        if (cancelled) return;
        const message =
          err instanceof Error ? err.message : "Error al cargar el quiz";

        // Si es porque no completó las lecciones → bloqueado
        if (
          message.toLowerCase().includes("completar todas las lecciones") ||
          message.toLowerCase().includes("lessons")
        ) {
          setPhase("blocked");
        } else {
          setError(message);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [moduleId]);

  if (phase === "loading") {
    return (
      <div className={styles.loadingWrapper}>
        <Spinner size="lg" label="Cargando cuestionario..." />
      </div>
    );
  }

  if (phase === "blocked") {
    return (
      <div className={styles.page}>
        <div
          style={{
            padding: 40,
            textAlign: "center",
            background: "var(--color-surface)",
            borderRadius: 12,
            border: "1px solid var(--color-border)",
          }}
        >
          <h2>🔒 Evaluación bloqueada</h2>
          <p style={{ color: "var(--color-text-muted)" }}>
            Debes completar todas las lecciones del módulo antes de rendir la
            evaluación.
          </p>
          <Button
            variant="primary"
            onClick={() => navigate(buildRoute.courseDetail(courseId ?? ""))}
          >
            Volver al curso
          </Button>
        </div>
      </div>
    );
  }

  if (error || !quiz || !courseId || !moduleId) {
    return (
      <div className={styles.page}>
        <div style={{ padding: 40, textAlign: "center" }}>
          <p style={{ color: "var(--color-danger)" }}>
            {error ?? "Quiz no disponible"}
          </p>
          <Button
            variant="outline"
            onClick={() => navigate(buildRoute.courseDetail(courseId ?? ""))}
          >
            Volver al curso
          </Button>
        </div>
      </div>
    );
  }

  const currentQuestion = quiz.questions[currentIndex];
  const selectedOptionId = answers[currentQuestion.id] ?? null;
  const isLastQuestion = currentIndex === quiz.questions.length - 1;
  const allAnswered = quiz.questions.every((q) => answers[q.id]);

  const handleSelect = (optionId: string) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionId }));
  };

  const handleNext = () => {
    if (!isLastQuestion) setCurrentIndex((i) => i + 1);
  };

  const handlePrevious = () => {
    if (currentIndex > 0) setCurrentIndex((i) => i - 1);
  };

  const handleSubmit = async () => {
    setPhase("submitting");
    try {
      const r = await quizRepository.submitQuiz({
        moduleId,
        answers: quiz.questions.map((q) => ({
          questionId: q.id,
          selectedOptionId: answers[q.id] ?? null,
        })),
      });
      setResult(r);
      setPhase("result");
    } catch (err) {
      console.error("[QuizPage] submit error:", err);
      setPhase("answering");
    }
  };

  const handleRetry = () => {
    // Recarga el quiz (nuevas preguntas aleatorias)
    setPhase("loading");
    quizRepository
      .getQuizByModule(moduleId)
      .then((q) => {
        setQuiz(q);
        setAnswers({});
        setCurrentIndex(0);
        setResult(null);
        setPhase("answering");
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Error");
      });
  };

  const handleContinue = () => {
    navigate(buildRoute.courseDetail(courseId));
  };

  if (phase === "result" && result) {
    return (
      <div className={styles.page}>
        <QuizResult
          attempt={{
            id: result.attemptId,
            quizId: quiz.id,
            userId: "",
            score: result.score,
            passed: result.passed,
            startedAt: new Date().toISOString(),
            completedAt: new Date().toISOString(),
            answers: [],
          }}
          totalQuestions={result.totalQuestions}
          onRetry={handleRetry}
          onContinue={handleContinue}
        />
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <QuizHeader quiz={quiz} />

      <QuizProgress current={currentIndex + 1} total={quiz.questions.length} />

      <div className={styles.questionWrapper}>
        <QuizQuestion
          question={currentQuestion}
          selectedOptionId={selectedOptionId}
          onSelect={handleSelect}
        />
      </div>

      <div className={styles.actions}>
        <Button
          variant="ghost"
          size="md"
          onClick={handlePrevious}
          disabled={currentIndex === 0 || phase === "submitting"}
        >
          ← Anterior
        </Button>

        {!isLastQuestion ? (
          <Button
            variant="primary"
            size="md"
            onClick={handleNext}
            disabled={!selectedOptionId}
          >
            Siguiente →
          </Button>
        ) : (
          <Button
            variant="primary"
            size="md"
            onClick={handleSubmit}
            disabled={!allAnswered || phase === "submitting"}
            isLoading={phase === "submitting"}
          >
            {phase === "submitting" ? "Evaluando..." : "Enviar respuestas"}
          </Button>
        )}
      </div>
    </div>
  );
}
