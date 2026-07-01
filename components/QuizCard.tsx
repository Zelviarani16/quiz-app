'use client';

import { Question } from '@/data/questions';

interface QuizCardProps {
  question: Question;
  selectedAnswer: number | null;
  onSelectAnswer: (index: number) => void;
}

export default function QuizCard({
  question,
  selectedAnswer,
  onSelectAnswer,
}: QuizCardProps) {
  const isAnswered = selectedAnswer !== null;
  const correctAnswer = question.correctAnswer;

  const getOptionStyles = (index: number) => {
    const baseStyles =
      'w-full p-5 rounded-xl border-2 transition-all duration-200 cursor-pointer text-left';

    if (!isAnswered) {
      // Belum dijawab
      return `${baseStyles} border-[var(--border)] bg-[var(--background-card)]
              hover:border-[var(--accent)] hover:bg-[var(--background-card)]/80`;
    }

    // Sudah dijawab
    if (index === correctAnswer) {
      // Jawaban benar selalu hijau
      return `${baseStyles} border-[var(--correct)] bg-[var(--correct-bg)] text-[var(--correct)]`;
    }

    if (index === selectedAnswer && selectedAnswer !== correctAnswer) {
      // Jawaban yang dipilih tapi salah
      return `${baseStyles} border-[var(--wrong)] bg-[var(--wrong-bg)] text-[var(--wrong)]`;
    }

    // Opsi lain yang tidak dipilih (sudah dijawab tapi bukan jawaban benar)
    return `${baseStyles} border-[var(--border)] bg-[var(--background-card)]/50 opacity-50 cursor-not-allowed`;
  };

  const optionLabels = ['A', 'B', 'C', 'D'];

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Question Card */}
      <div className="bg-[var(--background-card)] border border-[var(--border)] rounded-xl p-6 mb-6">
        <h2 className="text-xl md:text-2xl font-semibold text-[var(--text-primary)] leading-relaxed">
          {question.question}
        </h2>
      </div>

      {/* Options */}
      <div className="space-y-4">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => !isAnswered && onSelectAnswer(index)}
            disabled={isAnswered}
            className={getOptionStyles(index)}
          >
            <div className="flex items-start gap-4">
              <span
                className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-semibold text-sm
                  ${
                    isAnswered
                      ? index === correctAnswer
                        ? 'bg-[var(--correct)] text-[var(--background)]'
                        : index === selectedAnswer
                        ? 'bg-[var(--wrong)] text-[var(--background)]'
                        : 'bg-[var(--border)] text-[var(--text-muted)]'
                      : 'bg-[var(--border)] text-[var(--text-primary)]'
                  }`}
              >
                {optionLabels[index]}
              </span>
              <span className="flex-1 pt-1">{option}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Explanation */}
      {isAnswered && (
        <div
          className={`mt-6 p-5 rounded-xl border-2 ${
            selectedAnswer === correctAnswer
              ? 'border-[var(--correct)] bg-[var(--correct-bg)]'
              : 'border-[var(--wrong)] bg-[var(--wrong-bg)]'
          }`}
        >
          <div className="flex items-start gap-3">
            <span
              className={`flex-shrink-0 text-lg ${
                selectedAnswer === correctAnswer
                  ? 'text-[var(--correct)]'
                  : 'text-[var(--wrong)]'
              }`}
            >
              {selectedAnswer === correctAnswer ? '✓' : '✗'}
            </span>
            <div>
              <p
                className={`font-semibold mb-2 ${
                  selectedAnswer === correctAnswer
                    ? 'text-[var(--correct)]'
                    : 'text-[var(--wrong)]'
                }`}
              >
                {selectedAnswer === correctAnswer
                  ? 'Benar!'
                  : 'Kurang tepat!'}
              </p>
              <p className="text-[var(--text-primary)] leading-relaxed">
                {question.explanation}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
