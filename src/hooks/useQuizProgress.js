// ─────────────────────────────────────────────────────────────────────────────
// useQuizProgress — saves & restores quiz state in sessionStorage
// ─────────────────────────────────────────────────────────────────────────────
import { useState, useEffect } from 'react';

const KEY = 'futurepath_quiz_progress';

const EMPTY = {
  quizStep: 0,
  scores: { tech: 0, math: 0, science: 0, business: 0, social: 0, arts: 0 },
};

export function useQuizProgress() {
  const [saved, setSaved] = useState(() => {
    try {
      const raw = sessionStorage.getItem(KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      // Only restore if mid-quiz (step > 0)
      return parsed.quizStep > 0 ? parsed : null;
    } catch {
      return null;
    }
  });

  function save(quizStep, scores) {
    const data = { quizStep, scores };
    sessionStorage.setItem(KEY, JSON.stringify(data));
    setSaved(data);
  }

  function clear() {
    sessionStorage.removeItem(KEY);
    setSaved(null);
  }

  return { saved, save, clear };
}
