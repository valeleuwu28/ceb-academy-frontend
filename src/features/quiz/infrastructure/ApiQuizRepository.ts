import type {
  QuizRepository,
  SubmitQuizInput,
} from "@core/ports/QuizRepository";
import type {
  Quiz,
  Question,
  QuestionOption,
  QuizResult,
} from "@core/domain/entities/Quiz";
import { apiClient } from "@shared/api/ApiClient";

interface ApiOption {
  id: number;
  text: string;
}

interface ApiQuestion {
  id: number;
  text: string;
  type: string;
  points: number;
  options: ApiOption[];
}

interface ApiQuiz {
  id: number;
  moduleId: number;
  title: string;
  description: string | null;
  passingScore: number;
  maxAttempts: number | null;
  questions: ApiQuestion[];
}

interface ApiResult {
  attemptId: number;
  score: number;
  passed: boolean;
  correctAnswers: number;
  totalQuestions: number;
  details: Array<{
    questionId: number;
    selectedOptionId: number | null;
    isCorrect: boolean;
  }>;
}

function mapQuiz(api: ApiQuiz): Quiz {
  return {
    id: String(api.id),
    moduleId: String(api.moduleId),
    title: api.title,
    description: api.description ?? undefined,
    passingScore: api.passingScore,
    maxAttempts: api.maxAttempts,
    questions: api.questions.map(
      (q): Question => ({
        id: String(q.id),
        text: q.text,
        type: q.type as Question["type"],
        points: q.points,
        options: q.options.map(
          (o): QuestionOption => ({
            id: String(o.id),
            text: o.text,
          }),
        ),
      }),
    ),
  };
}

function mapResult(api: ApiResult): QuizResult {
  return {
    attemptId: String(api.attemptId),
    score: api.score,
    passed: api.passed,
    correctAnswers: api.correctAnswers,
    totalQuestions: api.totalQuestions,
    details: api.details.map((d) => ({
      questionId: String(d.questionId),
      selectedOptionId:
        d.selectedOptionId !== null ? String(d.selectedOptionId) : null,
      isCorrect: d.isCorrect,
    })),
  };
}

export class ApiQuizRepository implements QuizRepository {
  async getQuizByModule(moduleId: string): Promise<Quiz> {
    const res = await apiClient.get<{ quiz: ApiQuiz }>(
      `/quizzes/modules/${moduleId}`,
    );
    return mapQuiz(res.quiz);
  }

  async submitQuiz(input: SubmitQuizInput): Promise<QuizResult> {
    const res = await apiClient.post<{ result: ApiResult }>(
      `/quizzes/modules/${input.moduleId}/submit`,
      {
        answers: input.answers.map((a) => ({
          questionId: Number(a.questionId),
          selectedOptionId:
            a.selectedOptionId !== null ? Number(a.selectedOptionId) : null,
        })),
      },
    );
    return mapResult(res.result);
  }
}

export const apiQuizRepository = new ApiQuizRepository();
