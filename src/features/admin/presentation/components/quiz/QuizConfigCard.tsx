import { useState, useEffect } from "react";
import { Save } from "lucide-react";
import { Card } from "@shared/components/Card";
import { Input } from "@shared/components/Input";
import { Button } from "@shared/components/Button";
import { apiAdminRepository } from "../../../infrastructure/ApiAdminRepository";
import type { AdminQuizDetail } from "@core/ports/AdminRepository";
import styles from "./QuizConfigCard.module.css";

interface QuizConfigCardProps {
  quiz: AdminQuizDetail;
  onSaved: () => void;
}

export function QuizConfigCard({ quiz, onSaved }: QuizConfigCardProps) {
  const [title, setTitle] = useState(quiz.title);
  const [description, setDescription] = useState(quiz.description ?? "");
  const [passingScore, setPassingScore] = useState(quiz.passingScore);
  const [maxAttempts, setMaxAttempts] = useState<number | "">(
    quiz.maxAttempts ?? "",
  );
  const [shuffleQuestions, setShuffleQuestions] = useState(
    quiz.shuffleQuestions,
  );
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    setTitle(quiz.title);
    setDescription(quiz.description ?? "");
    setPassingScore(quiz.passingScore);
    setMaxAttempts(quiz.maxAttempts ?? "");
    setShuffleQuestions(quiz.shuffleQuestions);
  }, [quiz.id]);

  const handleSave = async () => {
    setIsSaving(true);
    setMessage(null);
    try {
      await apiAdminRepository.updateQuiz(quiz.id, {
        title: title.trim(),
        description: description.trim() || undefined,
        passingScore,
        maxAttempts: maxAttempts === "" ? null : Number(maxAttempts),
        shuffleQuestions,
      });
      setMessage("Guardado ✅");
      onSaved();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Error");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Card padding="lg" className={styles.card}>
      <h2 className={styles.title}>Configuración del quiz</h2>

      <Input
        label="Título *"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        fullWidth
      />

      <div className={styles.field}>
        <label className={styles.label}>Descripción</label>
        <textarea
          className={styles.textarea}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
        />
      </div>

      <div className={styles.row}>
        <Input
          label="Nota mínima (%)"
          type="number"
          min={0}
          max={100}
          value={String(passingScore)}
          onChange={(e) => setPassingScore(Number(e.target.value))}
          fullWidth
        />

        <Input
          label="Máx. intentos (vacío = ilimitado)"
          type="number"
          min={1}
          value={maxAttempts === "" ? "" : String(maxAttempts)}
          onChange={(e) =>
            setMaxAttempts(e.target.value === "" ? "" : Number(e.target.value))
          }
          fullWidth
        />
      </div>

      <label className={styles.checkbox}>
        <input
          type="checkbox"
          checked={shuffleQuestions}
          onChange={(e) => setShuffleQuestions(e.target.checked)}
        />
        <span>Mezclar preguntas en cada intento</span>
      </label>

      <div className={styles.footer}>
        {message && <span className={styles.message}>{message}</span>}
        <Button
          variant="primary"
          size="md"
          leftIcon={<Save size={16} />}
          onClick={handleSave}
          isLoading={isSaving}
        >
          Guardar configuración
        </Button>
      </div>
    </Card>
  );
}
