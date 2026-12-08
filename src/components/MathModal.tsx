import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { MathQuestion } from '../types/game';
import { DiamondIcon } from './DiamondIcon';

interface MathModalProps {
  question: MathQuestion;
  onAnswerSubmitted: (isCorrect: boolean) => void;
  onContinue: () => void;
}

const QUESTION_DURATION_SECONDS = 20;
const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

const OPERATION_LABELS: Record<MathQuestion['operation'], string> = {
  addition: 'Addition',
  subtraction: 'Subtraction',
  multiplication: 'Multiplication',
  division: 'Division',
};

export const MathModal: React.FC<MathModalProps> = ({
  question,
  onAnswerSubmitted,
  onContinue,
}) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isLocked, setIsLocked] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [timeLeft, setTimeLeft] = useState(QUESTION_DURATION_SECONDS);

  const hasSubmittedRef = useRef(false);
  const onAnswerSubmittedRef = useRef(onAnswerSubmitted);
  onAnswerSubmittedRef.current = onAnswerSubmitted;

  // Reset local state whenever a new question ID arrives
  useEffect(() => {
    setSelectedOption(null);
    setIsLocked(false);
    setTimedOut(false);
    setTimeLeft(QUESTION_DURATION_SECONDS);
    hasSubmittedRef.current = false;
  }, [question.id]);

  // Per-question countdown timer (stops immediately once answered or timed out)
  useEffect(() => {
    if (isLocked) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(intervalId);
          if (!hasSubmittedRef.current) {
            hasSubmittedRef.current = true;
            setIsLocked(true);
            setTimedOut(true);
            onAnswerSubmittedRef.current(false);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [isLocked, question.id]);

  const handleSelect = (option: number) => {
    // Prevent answering the same question multiple times
    if (isLocked || hasSubmittedRef.current) return;

    hasSubmittedRef.current = true;
    setSelectedOption(option);
    setIsLocked(true);
    const isCorrect = option === question.correctAnswer;
    onAnswerSubmitted(isCorrect);
  };

  // Support keyboard shortcuts (1-4 to pick an answer, Enter/Space to continue)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isLocked) {
        const index = ['1', '2', '3', '4'].indexOf(e.key);
        if (index !== -1 && question.options[index] !== undefined) {
          e.preventDefault();
          handleSelect(question.options[index]);
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onContinue();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const isCorrect = !timedOut && selectedOption === question.correctAnswer;
  const isLowTime = !isLocked && timeLeft <= 5;
  const progressRatio = Math.max(0, Math.min(1, timeLeft / QUESTION_DURATION_SECONDS));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/75 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="math-modal-title"
    >
      <div
        className={`animate-modal-in w-full max-w-md rounded-3xl bg-[#FFFDF7] text-stone-900 shadow-2xl border-4 border-sky-400 overflow-hidden ${
          isLocked && !isCorrect ? 'animate-gentle-shake' : ''
        }`}
      >
        {/* Top Diamond Discovery Header */}
        <div className="bg-gradient-to-b from-sky-500 to-sky-600 px-6 py-5 text-white flex items-center gap-4">
          <div className="w-16 h-16 shrink-0 rounded-2xl bg-sky-950/30 border border-white/25 flex items-center justify-center animate-diamond-discover">
            <DiamondIcon className="w-13 h-13" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold tracking-wide text-sky-100">
              {OPERATION_LABELS[question.operation]} Challenge
            </p>
            <h2
              id="math-modal-title"
              className="text-2xl font-bold leading-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Diamond Discovered!
            </h2>
            <p className="text-sm text-sky-100 mt-0.5">
              Answer correctly for <span className="font-bold text-amber-200">+2 points</span>
            </p>
          </div>
        </div>

        {/* Per-Question Countdown Bar */}
        <div className="px-6 pt-4">
          <div className="flex items-center justify-between gap-2 text-sm font-bold mb-1.5">
            <span
              className={`inline-flex items-center gap-1.5 ${
                isLowTime || timedOut ? 'text-rose-600' : 'text-sky-800'
              }`}
            >
              <Clock className="w-4 h-4 shrink-0" />
              <span>
                {timedOut
                  ? "Time's Up"
                  : isLocked
                  ? 'Answered'
                  : isLowTime
                  ? 'Hurry!'
                  : 'Question Timer'}
              </span>
            </span>
            <span
              className={`font-mono tabular-nums text-base ${
                isLowTime || timedOut ? 'text-rose-600' : 'text-sky-700'
              }`}
              data-testid="question-timer-value"
            >
              {timeLeft}s
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-stone-200 overflow-hidden">
            <div
              className={`h-full w-full origin-left transition-transform duration-300 ease-linear rounded-full ${
                isLowTime || timedOut ? 'bg-rose-500' : 'bg-sky-500'
              }`}
              style={{ transform: `scaleX(${progressRatio})` }}
            />
          </div>
        </div>

        {/* Question Prompt Body */}
        <div className="p-6 pt-4">
          <div className="rounded-2xl bg-amber-50/80 border-2 border-amber-200/80 px-5 py-5 text-center mb-5">
            <p className="text-sm font-semibold text-stone-600 mb-1">
              What is the answer?
            </p>
            <p
              className="text-4xl sm:text-5xl font-bold text-stone-900 tabular-nums tracking-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {question.expression} = ?
            </p>
          </div>

          {/* 4 Multiple Choice Buttons */}
          <div className="grid grid-cols-2 gap-3">
            {question.options.map((option, idx) => {
              const isSelected = selectedOption === option;
              const isOptionCorrect = option === question.correctAnswer;

              let buttonClasses =
                'bg-white border-2 border-stone-300 text-stone-900 hover:border-sky-500 hover:bg-sky-50 shadow-[0_4px_0_#d6d3d1] active:translate-y-0.5 active:shadow-[0_2px_0_#d6d3d1]';

              if (isLocked) {
                if (isOptionCorrect) {
                  buttonClasses =
                    'bg-emerald-500 border-2 border-emerald-700 text-white shadow-[0_4px_0_#047857]';
                } else if (isSelected && !isOptionCorrect) {
                  buttonClasses =
                    'bg-rose-500 border-2 border-rose-700 text-white shadow-[0_4px_0_#be123c]';
                } else {
                  buttonClasses =
                    'bg-stone-100 border-2 border-stone-200 text-stone-400 shadow-none opacity-75';
                }
              }

              return (
                <button
                  key={`${question.id}-opt-${idx}`}
                  type="button"
                  disabled={isLocked}
                  onClick={() => handleSelect(option)}
                  className={`min-h-[60px] rounded-2xl px-4 py-3 flex items-center justify-between gap-2 transition-all duration-150 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-sky-500 ${
                    isLocked ? 'cursor-default' : 'cursor-pointer'
                  } ${buttonClasses}`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold shrink-0 ${
                      isLocked && (isOptionCorrect || isSelected)
                        ? 'bg-black/20 text-white'
                        : 'bg-stone-100 text-stone-600'
                    }`}
                  >
                    {OPTION_LETTERS[idx]}
                  </span>
                  <span className="text-2xl font-bold font-mono tabular-nums flex-1 text-center">
                    {option}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Feedback & Continue Bar */}
          {isLocked && (
            <div className="mt-5 animate-modal-in">
              <div
                className={`rounded-2xl px-4 py-3 flex items-center gap-3 mb-4 border-2 ${
                  isCorrect
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                    : 'bg-rose-50 border-rose-300 text-rose-900'
                }`}
              >
                {isCorrect ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                ) : (
                  <XCircle className="w-6 h-6 text-rose-600 shrink-0" />
                )}
                <div className="text-sm font-semibold leading-snug">
                  {isCorrect ? (
                    <span>Awesome job! You earned +2 points!</span>
                  ) : timedOut ? (
                    <span>
                      Time&apos;s up (-1 point). {question.expression} ={' '}
                      <strong className="font-mono">{question.correctAnswer}</strong>.
                    </span>
                  ) : (
                    <span>
                      Not quite (-1 point). {question.expression} ={' '}
                      <strong className="font-mono">{question.correctAnswer}</strong>.
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={onContinue}
                autoFocus
                className="w-full min-h-[52px] rounded-2xl bg-sky-500 hover:bg-sky-600 active:translate-y-0.5 text-white font-bold text-lg shadow-[0_4px_0_#0369a1] transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <span>Keep Digging</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
