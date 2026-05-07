import { useEffect, useState } from 'react';
import { questions } from '../data/questions';
import { programQuestions } from '../data/programQuestions';
import { useLang } from '../context/LanguageContext';

export default function Quiz({
  quizStep,
  quizStage,
  selectedFaculty,
  selected,
  setSelected,
  onNext,
  onBack,
  savedProgress,
  onResume,
  onStartFresh,
}) {
  const { t } = useLang();

  // Get questions based on stage
  const isStage1 = quizStage === 'faculty';
  const currentQuestions = isStage1 ? questions : (selectedFaculty ? programQuestions[selectedFaculty.id] : []);
  const question = currentQuestions[quizStep];
  const totalQuestions = currentQuestions.length;
  const progress = Math.round((quizStep / totalQuestions) * 100);
  const isLast = quizStep === totalQuestions - 1;
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 300);
    return () => clearTimeout(timer);
  }, [quizStep]);

  return (
    <div className="min-h-[calc(100vh-64px)] animate-fade-in-up bg-gradient-to-br from-brand-cream via-[#f8f6f1] to-[#f0ebe3] px-6 py-10">
      <div className="mx-auto max-w-3xl">
        {isStage1 && savedProgress && quizStep === 0 && (
          <div className="mb-8 rounded-[20px] border border-brand-gold/60 bg-gradient-to-r from-[#fff8ed] to-[#fef7e8] p-6 shadow-[0_8px_32px_rgba(200,168,75,0.15)]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-gold/20 text-lg">📚</div>
                <div>
                  <div className="text-sm font-semibold text-neutral-700">{t.resumeBanner}</div>
                  <div className="text-xs text-neutral-500">
                    {t.question} {savedProgress.quizStep + 1} {t.of} {questions.length}
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={onResume}
                  className="rounded-lg bg-brand-blue px-5 py-2.5 font-serif text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-blue-dark hover:shadow-[0_8px_24px_rgba(0,51,102,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                >
                  {t.resumeBtn}
                </button>
                <button
                  type="button"
                  onClick={onStartFresh}
                  className="rounded-lg border border-brand-border bg-white px-5 py-2.5 font-serif text-sm text-neutral-600 transition hover:border-brand-gold hover:bg-[#fffdf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                >
                  {t.startFresh}
                </button>
              </div>
            </div>
          </div>
        )}

        {!isStage1 && selectedFaculty && (
          <div className="mb-8 rounded-[20px] border border-brand-gold/60 bg-gradient-to-r from-[#fff8ed] to-[#fef7e8] p-6 shadow-[0_8px_32px_rgba(200,168,75,0.15)]">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm">
                {selectedFaculty.icon}
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold text-neutral-700">Faculty Selected</div>
                <div className="text-lg font-bold text-brand-blue">{selectedFaculty.name}</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-neutral-500">Now choosing your</div>
                <div className="text-sm font-semibold text-brand-gold">Program</div>
              </div>
            </div>
          </div>
        )}

        <div className="mb-8">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue/10 text-xl">
                {isStage1 ? '🎯' : '📋'}
              </div>
              <div>
                <div className="text-sm text-neutral-500">
                  {isStage1 ? 'Faculty Quiz' : 'Program Quiz'} - {t.question} {quizStep + 1} {t.of} {totalQuestions}
                </div>
                <div className="text-lg font-semibold text-brand-blue">{progress}% Complete</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-brand-gold">{progress}%</div>
              <div className="text-xs text-neutral-500">
                {isStage1 ? 'Stage 1 of 2' : 'Stage 2 of 2'}
              </div>
            </div>
          </div>
          <div className="relative h-3 overflow-hidden rounded-full bg-[#e8e4dc] shadow-inner">
            <div
              className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-brand-blue via-brand-gold to-[#e4c76a] transition-[width] duration-700 ease-out shadow-sm"
              style={{ width: `${progress}%` }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </div>
        </div>

        <div className={`rounded-[28px] border border-brand-border bg-white p-6 shadow-[0_12px_48px_rgba(0,34,68,0.08)] transition-all duration-300 ${isAnimating ? 'scale-[0.98] opacity-90' : 'scale-100 opacity-100'}`}>
          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-gold/10 text-lg">💭</div>
            <div className="h-0.5 flex-1 rounded-full bg-gradient-to-r from-brand-gold/30 to-transparent" />
          </div>

          <div className="mb-6">
            <h2 className="font-serif text-xl font-bold leading-tight text-brand-blue md:text-2xl">
              {question.text}
            </h2>
            <p className="mt-2 text-sm text-neutral-500">Choose the option that best describes you</p>
          </div>

          <div className="mb-6 grid gap-3">
            {question.options.map((opt, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSelected(i)}
                className={`group relative overflow-hidden rounded-[16px] border-2 p-4 text-left font-serif text-base transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold active:scale-[0.98] ${
                  selected === i
                    ? 'border-brand-blue bg-gradient-to-r from-brand-blue/5 to-brand-gold/5 shadow-[0_8px_24px_rgba(0,51,102,0.15)]'
                    : 'border-brand-border bg-white hover:border-brand-gold/50 hover:shadow-[0_4px_16px_rgba(0,34,68,0.06)]'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-all duration-200 ${
                      selected === i
                        ? 'bg-brand-blue text-white shadow-lg scale-110'
                        : 'bg-[#f0ece3] text-neutral-500 group-hover:bg-brand-gold/20 group-hover:text-brand-blue'
                    }`}
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                  <div className="flex-1">
                    <div className={`font-semibold transition-colors ${
                      selected === i ? 'text-brand-blue' : 'text-neutral-800'
                    }`}>
                      {opt.label}
                    </div>
                    {selected === i && (
                      <div className="mt-1 flex items-center gap-2 text-sm text-brand-blue">
                        <div className="h-1 w-1 rounded-full bg-brand-blue" />
                        Selected
                      </div>
                    )}
                  </div>
                  {selected === i && (
                    <div className="shrink-0 text-brand-blue">
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
                {selected === i && (
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-brand-blue to-brand-gold rounded-b-[14px]" />
                )}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBack}
              disabled={quizStep === 0 && isStage1}
              className="flex items-center gap-2 rounded-lg border border-brand-border bg-white px-5 py-2.5 font-serif text-sm text-neutral-600 transition hover:border-brand-gold hover:bg-[#fffdf8] disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold enabled:active:scale-[0.98]"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              {t.back}
            </button>

            <div className="flex items-center gap-3 text-sm text-neutral-500">
              <span>{quizStep + 1} / {totalQuestions}</span>
            </div>

            <button
              type="button"
              onClick={onNext}
              disabled={selected === null}
              className={`flex items-center gap-2 rounded-lg px-6 py-2.5 font-serif text-sm font-semibold text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold active:scale-[0.98] ${
                selected !== null
                  ? 'bg-gradient-to-r from-brand-blue to-brand-blue-dark shadow-[0_8px_24px_rgba(0,51,102,0.25)] hover:shadow-[0_12px_32px_rgba(0,51,102,0.35)]'
                  : 'cursor-not-allowed bg-neutral-300'
              }`}
            >
              {isLast ? (isStage1 ? 'Choose Faculty & Continue' : t.seeResult) : t.next}
              {selected !== null && (
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/60 px-4 py-2 text-xs text-neutral-500 shadow-sm backdrop-blur-sm">
            <div className="h-1.5 w-1.5 rounded-full bg-brand-gold animate-pulse" />
            {isStage1 ? 'Step 1: Choose your faculty match (5 questions)' : 'Step 2: Choose your program (3 questions)'}
          </div>
        </div>
      </div>
    </div>
  );
}
