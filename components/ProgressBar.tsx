'use client';

interface ProgressBarProps {
  currentQuestion: number;
  totalQuestions: number;
}

export default function ProgressBar({
  currentQuestion,
  totalQuestions,
}: ProgressBarProps) {
  const progress = ((currentQuestion) / totalQuestions) * 100;

  return (
    <div className="w-full">
      {/* Progress Header */}
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm font-medium text-[var(--text-muted)]">
          Soal {currentQuestion} dari {totalQuestions}
        </span>
        <span className="text-sm font-semibold text-[var(--accent)]">
          {Math.round(progress)}%
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 bg-[var(--border)] rounded-full overflow-hidden">
        <div
          className="h-full bg-[var(--accent)] rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
