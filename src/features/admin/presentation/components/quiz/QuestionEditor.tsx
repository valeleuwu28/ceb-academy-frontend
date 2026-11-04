import { useState, useEffect } from "react";
import {
  ChevronDown,
  ChevronRight,
  Trash2,
  ChevronUp,
  Plus,
  Check,
  X,
} from "lucide-react";
import { Button } from "@shared/components/Button";
import { Input } from "@shared/components/Input";
import { apiAdminRepository } from "../../../infrastructure/ApiAdminRepository";
import type {
  AdminQuizQuestion,
  AdminQuestionType,
} from "@core/ports/AdminRepository";
import styles from "./QuestionEditor.module.css";
import { cn } from "@shared/utils/cn";

interface QuestionEditorProps {
  question: AdminQuizQuestion;
  index: number;
  total: number;
  onRefresh: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
}

export function QuestionEditor({
  question,
  index,
  total,
  onRefresh,
  onMoveUp,
  onMoveDown,
}: QuestionEditorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [questionText, setQuestionText] = useState(question.questionText);
  const [questionType, setQuestionType] = useState<AdminQuestionType>(
    question.questionType,
  );
  const [explanation, setExplanation] = useState(question.explanation ?? "");
  const [isSaving, setIsSaving] = useState(false);
  const [newOptionText, setNewOptionText] = useState("");

  useEffect(() => {
    setQuestionText(question.questionText);
    setQuestionType(question.questionType);
    setExplanation(question.explanation ?? "");
  }, [question.id]);

  const handleSaveQuestion = async () => {
    setIsSaving(true);
    try {
      await apiAdminRepository.updateQuestion(question.id, {
        questionText: questionText.trim(),
        questionType,
        explanation: explanation.trim() || undefined,
      });
      onRefresh();
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteQuestion = async () => {
    if (!confirm("¿Eliminar esta pregunta y todas sus opciones?")) return;
    await apiAdminRepository.deleteQuestion(question.id);
    onRefresh();
  };

  const handleAddOption = async () => {
    if (!newOptionText.trim()) return;
    await apiAdminRepository.createOption(question.id, {
      optionText: newOptionText.trim(),
      isCorrect: false,
    });
    setNewOptionText("");
    onRefresh();
  };

  const handleToggleCorrect = async (optionId: string, current: boolean) => {
    await apiAdminRepository.updateOption(optionId, { isCorrect: !current });
    onRefresh();
  };

  const handleUpdateOptionText = async (optionId: string, text: string) => {
    await apiAdminRepository.updateOption(optionId, { optionText: text });
  };

  const handleDeleteOption = async (optionId: string) => {
    if (!confirm("¿Eliminar esta opción?")) return;
    await apiAdminRepository.deleteOption(optionId);
    onRefresh();
  };

  const hasCorrectOption = question.options.some((o) => o.isCorrect);

  return (
    <div className={styles.card}>
      <header className={styles.header}>
        <button
          type="button"
          className={styles.expandButton}
          onClick={() => setIsOpen((v) => !v)}
        >
          {isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
        </button>

        <span className={styles.number}>Pregunta {index + 1}</span>

        <span className={styles.text}>{question.questionText}</span>

        {!hasCorrectOption && (
          <span className={styles.warning}>Sin respuesta correcta</span>
        )}

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.iconButton}
            onClick={onMoveUp}
            disabled={index === 0}
          >
            <ChevronUp size={14} />
          </button>
          <button
            type="button"
            className={styles.iconButton}
            onClick={onMoveDown}
            disabled={index === total - 1}
          >
            <ChevronDown size={14} />
          </button>
          <button
            type="button"
            className={`${styles.iconButton} ${styles.danger}`}
            onClick={handleDeleteQuestion}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </header>

      {isOpen && (
        <div className={styles.body}>
          <div className={styles.field}>
            <label className={styles.label}>Enunciado de la pregunta</label>
            <textarea
              className={styles.textarea}
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              rows={2}
            />
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label}>Tipo</label>
              <select
                className={styles.select}
                value={questionType}
                onChange={(e) =>
                  setQuestionType(e.target.value as AdminQuestionType)
                }
              >
                <option value="MULTIPLE_CHOICE">Opción múltiple</option>
                <option value="TRUE_FALSE">Verdadero / Falso</option>
                <option value="MULTIPLE_SELECT">Selección múltiple</option>
              </select>
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Explicación (opcional)</label>
              <input
                className={styles.input}
                value={explanation}
                onChange={(e) => setExplanation(e.target.value)}
                placeholder="Feedback para el estudiante"
              />
            </div>
          </div>

          <div className={styles.optionsSection}>
            <h4 className={styles.optionsTitle}>Opciones de respuesta</h4>
            <p className={styles.optionsHint}>
              Haz click en el círculo para marcar la correcta.
            </p>

            <ul className={styles.optionList}>
              {question.options.map((opt) => (
                <li key={opt.id} className={styles.optionItem}>
                  <button
                    type="button"
                    className={cn(
                      styles.correctToggle,
                      opt.isCorrect && styles.correctToggleActive,
                    )}
                    onClick={() => handleToggleCorrect(opt.id, opt.isCorrect)}
                    title={opt.isCorrect ? "Correcta" : "Marcar correcta"}
                  >
                    {opt.isCorrect ? <Check size={14} /> : <X size={14} />}
                  </button>

                  <input
                    type="text"
                    className={styles.optionInput}
                    value={opt.optionText}
                    onChange={(e) =>
                      handleUpdateOptionText(opt.id, e.target.value)
                    }
                    onBlur={(e) =>
                      handleUpdateOptionText(opt.id, e.target.value)
                    }
                  />

                  <button
                    type="button"
                    className={styles.iconButton}
                    onClick={() => handleDeleteOption(opt.id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </li>
              ))}
            </ul>

            <div className={styles.addOptionRow}>
              <input
                type="text"
                className={styles.input}
                value={newOptionText}
                onChange={(e) => setNewOptionText(e.target.value)}
                placeholder="Nueva opción"
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleAddOption();
                }}
              />
              <Button
                variant="outline"
                size="sm"
                leftIcon={<Plus size={14} />}
                onClick={handleAddOption}
                disabled={!newOptionText.trim()}
              >
                Agregar
              </Button>
            </div>
          </div>

          <div className={styles.footer}>
            <Button
              variant="primary"
              size="sm"
              onClick={handleSaveQuestion}
              isLoading={isSaving}
            >
              Guardar pregunta
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
