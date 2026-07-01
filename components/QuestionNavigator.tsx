'use client';

interface QuestionNavigatorProps {
  totalQuestions: number;
  answers: (number | null)[];
  currentQuestion: number;
  correctAnswers: boolean[];
  onNavigate: (index: number) => void;
}

export default function QuestionNavigator({
  totalQuestions,
  answers,
  currentQuestion,
  correctAnswers,
  onNavigate,
}: QuestionNavigatorProps) {
  const getStatusStyles = (index: number) => {
    const isCurrent = index === currentQuestion;
    const isAnswered = answers[index] !== null;
    const isCorrect = correctAnswers[index];

    if (isCurrent) {
      return 'ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-[var(--background)]';
    }

    if (!isAnswered) {
      return 'bg-[var(--border)] text-[var(--text-muted)]';
    }

    return isCorrect
      ? 'bg-[var(--correct)] text-[var(--background)]'
      : 'bg-[var(--wrong)] text-[var(--background)]';
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <h3 className="text-sm font-medium text-[var(--text-muted)] mb-4">
        Navigasi Soal
      </h3>
      <div className="grid grid-cols-5 md:grid-cols-10 gap-2 md:gap-3">
        {Array.from({ length: totalQuestions }, (_, i) => (
          <button
            key={i}
            onClick={() => onNavigate(i)}
            className={`
              w-10 h-10 md:w-12 md:h-12 rounded-xl font-semibold text-sm md:text-base
              transition-all duration-200 hover:scale-105
              ${getStatusStyles(i)}
            `}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mt-4 text-xs text-[var(--text-muted)]">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-[var(--border)]" />
          <span>Belum dijawab</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-[var(--correct)]" />
          <span>Benar</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-[var(--wrong)]" />
          <span>Salah</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded ring-2 ring-[var(--accent)]" />
          <span>Soal aktif</span>
        </div>
      </div>
    </div>
  );
}
