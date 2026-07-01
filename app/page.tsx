'use client';

import { useState } from 'react';
import { questions } from '@/data/questions';
import QuizCard from '@/components/QuizCard';
import ProgressBar from '@/components/ProgressBar';
import QuestionNavigator from '@/components/QuestionNavigator';
import ResultSummary from '@/components/ResultSummary';

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(
    new Array(questions.length).fill(null)
  );
  const [correctAnswers, setCorrectAnswers] = useState<boolean[]>(
    new Array(questions.length).fill(false)
  );
  const [showResult, setShowResult] = useState(false);

  const totalQuestions = questions.length;
  const currentQ = questions[currentQuestion];
  const selectedAnswer = answers[currentQuestion];
  const isLastQuestion = currentQuestion === totalQuestions - 1;
  const hasAnsweredCurrent = selectedAnswer !== null;

  const handleSelectAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null) return;

    const isCorrect = answerIndex === currentQ.correctAnswer;

    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answerIndex;
    setAnswers(newAnswers);

    const newCorrectAnswers = [...correctAnswers];
    newCorrectAnswers[currentQuestion] = isCorrect;
    setCorrectAnswers(newCorrectAnswers);
  };

  const handleNextQuestion = () => {
    if (isLastQuestion) {
      setShowResult(true);
    } else {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  const handleNavigate = (index: number) => {
    setCurrentQuestion(index);
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setAnswers(new Array(questions.length).fill(null));
    setCorrectAnswers(new Array(questions.length).fill(false));
    setShowResult(false);
  };

  const correctCount = correctAnswers.filter(Boolean).length;
  const wrongCount = totalQuestions - correctCount;

  return (
    <main className="min-h-screen bg-[var(--background)] py-8 px-4 md:py-12">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-2">
            Quiz Interaktif
          </h1>
          <p className="text-[var(--text-muted)]">
            Jawab setiap pertanyaan dengan benar
          </p>
        </header>

        {!showResult ? (
          <>
            {/* Progress Section */}
            <div className="bg-[var(--background-card)] border border-[var(--border)] rounded-xl p-4 md:p-6 mb-6">
              <ProgressBar
                currentQuestion={currentQuestion + 1}
                totalQuestions={totalQuestions}
              />
            </div>

            {/* Quiz Card */}
            <div className="mb-6">
              <QuizCard
                question={currentQ}
                selectedAnswer={selectedAnswer}
                onSelectAnswer={handleSelectAnswer}
              />
            </div>

            {/* Next Button */}
            <div className="flex justify-center mb-8">
              <button
                onClick={handleNextQuestion}
                disabled={!hasAnsweredCurrent}
                className={`
                  px-8 py-4 rounded-xl font-semibold text-lg
                  transition-all duration-200
                  ${
                    hasAnsweredCurrent
                      ? 'bg-[var(--accent)] hover:bg-[var(--accent)]/90 text-[var(--background)] hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-[var(--accent)]/20'
                      : 'bg-[var(--border)] text-[var(--text-muted)] cursor-not-allowed'
                  }
                `}
              >
                {isLastQuestion ? 'Lihat Hasil' : 'Soal Berikutnya →'}
              </button>
            </div>

            {/* Question Navigator */}
            <div className="bg-[var(--background-card)] border border-[var(--border)] rounded-xl p-4 md:p-6">
              <QuestionNavigator
                totalQuestions={totalQuestions}
                answers={answers}
                currentQuestion={currentQuestion}
                correctAnswers={correctAnswers}
                onNavigate={handleNavigate}
              />
            </div>
          </>
        ) : (
          <ResultSummary
            correctCount={correctCount}
            wrongCount={wrongCount}
            totalQuestions={totalQuestions}
            onRestart={handleRestart}
          />
        )}
      </div>
    </main>
  );
}
