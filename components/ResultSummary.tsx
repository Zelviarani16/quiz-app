'use client';

interface ResultSummaryProps {
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
  onRestart: () => void;
}

export default function ResultSummary({
  correctCount,
  wrongCount,
  totalQuestions,
  onRestart,
}: ResultSummaryProps) {
  const percentage = Math.round((correctCount / totalQuestions) * 100);

  const getGradeMessage = () => {
    if (percentage >= 90) return { text: 'Luar Biasa!', emoji: '🏆' };
    if (percentage >= 80) return { text: 'Sangat Baik!', emoji: '🌟' };
    if (percentage >= 70) return { text: 'Baik', emoji: '👍' };
    if (percentage >= 60) return { text: 'Cukup Baik', emoji: '💪' };
    if (percentage >= 50) return { text: 'Perlu Belajar Lagi', emoji: '📚' };
    return { text: 'Tetap Semangat!', emoji: '💪' };
  };

  const grade = getGradeMessage();

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Result Header */}
      <div className="text-center mb-8">
        <div className="text-6xl mb-4">{grade.emoji}</div>
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-2">
          Quiz Selesai!
        </h1>
        <p className="text-xl text-[var(--accent)] font-semibold">
          {grade.text}
        </p>
      </div>

      {/* Score Card */}
      <div className="bg-[var(--background-card)] border border-[var(--border)] rounded-2xl p-6 md:p-8 mb-6">
        {/* Main Score */}
        <div className="text-center mb-8">
          <p className="text-[var(--text-muted)] text-sm mb-2">Skor Akhir</p>
          <div className="flex items-baseline justify-center gap-2">
            <span className="text-5xl md:text-6xl font-bold text-[var(--accent)]">
              {percentage}%
            </span>
          </div>
          <p className="text-[var(--text-primary)] mt-2">
            {correctCount} dari {totalQuestions} soal benar
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          {/* Correct Count */}
          <div className="bg-[var(--correct-bg)] border border-[var(--correct)]/30 rounded-xl p-5 text-center">
            <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[var(--correct)]/20 flex items-center justify-center">
              <span className="text-2xl">✓</span>
            </div>
            <p className="text-3xl font-bold text-[var(--correct)] mb-1">
              {correctCount}
            </p>
            <p className="text-sm text-[var(--text-muted)]">Benar</p>
          </div>

          {/* Wrong Count */}
          <div className="bg-[var(--wrong-bg)] border border-[var(--wrong)]/30 rounded-xl p-5 text-center">
            <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[var(--wrong)]/20 flex items-center justify-center">
              <span className="text-2xl">✗</span>
            </div>
            <p className="text-3xl font-bold text-[var(--wrong)] mb-1">
              {wrongCount}
            </p>
            <p className="text-sm text-[var(--text-muted)]">Salah</p>
          </div>
        </div>
      </div>

      {/* Restart Button */}
      <button
        onClick={onRestart}
        className="w-full py-4 px-6 bg-[var(--accent)] hover:bg-[var(--accent)]/90
                   text-[var(--background)] font-semibold text-lg rounded-xl
                   transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]
                   shadow-lg shadow-[var(--accent)]/20"
      >
        🔄 Ulangi Quiz
      </button>
    </div>
  );
}
