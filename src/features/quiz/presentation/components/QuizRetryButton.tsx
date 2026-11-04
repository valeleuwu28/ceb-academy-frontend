import { RotateCcw } from "lucide-react";
import { Button } from "@shared/components/Button";

interface QuizRetryButtonProps {
  onRetry: () => void;
}

export function QuizRetryButton({ onRetry }: QuizRetryButtonProps) {
  return (
    <Button
      variant="outline"
      size="lg"
      leftIcon={<RotateCcw size={16} />}
      onClick={onRetry}
    >
      Reintentar
    </Button>
  );
}
