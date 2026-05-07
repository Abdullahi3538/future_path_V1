// ─────────────────────────────────────────────────────────────────────────────
// QUIZ QUESTIONS DATA - FACULTY SELECTION (5 Main Questions)
// Edit, add, or remove questions here.
// Each option has a `scores` object that maps to faculty score keys:
//   tech, math, science, business, social, arts
// ─────────────────────────────────────────────────────────────────────────────

export const questions = [
  {
    text: "Which subject did you enjoy most in high school?",
    options: [
      { label: "Biology & Chemistry",        scores: { science: 4, math: 1 } },
      { label: "Maths & Physics",             scores: { math: 4, tech: 2, science: 1 } },
      { label: "History, Arabic & Languages", scores: { social: 3, arts: 3 } },
      { label: "ICT & Computers",             scores: { tech: 4, math: 2 } },
    ],
  },
  {
    text: "Which activity sounds most exciting to you?",
    options: [
      { label: "Treating patients & saving lives",  scores: { science: 4, social: 1 } },
      { label: "Building apps or digital systems",  scores: { tech: 4, math: 1 } },
      { label: "Running a business or startup",     scores: { business: 4, math: 1 } },
      { label: "Teaching and mentoring others",     scores: { social: 4, arts: 1 } },
    ],
  },
  {
    text: "What matters most to you in a career?",
    options: [
      { label: "Helping people & serving my community", scores: { social: 3, science: 1 } },
      { label: "High income & financial growth",        scores: { business: 3, math: 1 } },
      { label: "Innovation & technology impact",        scores: { tech: 3, math: 1 } },
      { label: "Building & creating things",            scores: { math: 2, tech: 2, arts: 1 } },
    ],
  },
  {
    text: "Which challenge in Somalia interests you most?",
    options: [
      { label: "Improving healthcare access",     scores: { science: 4, social: 1 } },
      { label: "Growing the economy & businesses",scores: { business: 4, math: 1 } },
      { label: "Building infrastructure & cities",scores: { math: 3, tech: 2 } },
      { label: "Improving food security & farming",scores: { science: 3, social: 2 } },
    ],
  },
  {
    text: "How comfortable are you with mathematics?",
    options: [
      { label: "I love it — it is my strongest subject", scores: { math: 4, tech: 1 } },
      { label: "I am comfortable with it",               scores: { math: 2 } },
      { label: "I prefer science & practical subjects",  scores: { science: 2 } },
      { label: "I prefer social & creative topics",      scores: { social: 2, arts: 1 } },
    ],
  },
];
