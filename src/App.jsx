import { useEffect, useState } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';

import Navbar       from './components/Navbar';
import Footer       from './components/Footer';
import FacultyModal from './components/FacultyModal';
import ScrollToTop  from './components/ScrollToTop';
import Chatbot      from './components/Chatbot';

import Home     from './pages/Home';
import Browse   from './pages/Browse';
import Discover from './pages/Discover';
import Quiz     from './pages/Quiz';
import Result   from './pages/Result';

import { questions }        from './data/questions';
import { programQuestions } from './data/programQuestions';
import { faculties }        from './data/faculties';
import { useQuizProgress }  from './hooks/useQuizProgress';
import { ROUTES }           from './constants/routes';

const EMPTY_SCORES = { tech: 0, math: 0, science: 0, business: 0, social: 0, arts: 0 };
const RESULT_KEY = 'futurepath_quiz_result';

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [quizStep,     setQuizStep]     = useState(0);
  const [quizStage,    setQuizStage]    = useState('faculty');
  const [scores,       setScores]       = useState({ ...EMPTY_SCORES });
  const [selected,     setSelected]     = useState(null);
  const [result,       setResult]       = useState(null);
  const [rawScores,    setRawScores]    = useState({ ...EMPTY_SCORES });
  const [modalFaculty, setModalFaculty] = useState(null);
  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [programAnswers, setProgramAnswers] = useState([]);

  const { saved, save, clear } = useQuizProgress();

  const loadSavedResult = () => {
    try {
      const raw = localStorage.getItem(RESULT_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  };

  useEffect(() => {
    const persisted = loadSavedResult();
    if (!persisted) return;
    setResult(persisted.result);
    setRawScores(persisted.rawScores || { ...EMPTY_SCORES });
  }, []);

  useEffect(() => {
    if (location.pathname !== ROUTES.result) return;
    const persisted = loadSavedResult();
    if (!persisted) return;
    setResult(persisted.result);
    setRawScores(persisted.rawScores || { ...EMPTY_SCORES });
  }, [location.pathname]);

  const saveResult = (resultData, scoresData) => {
    const payload = {
      result: resultData,
      rawScores: scoresData,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(RESULT_KEY, JSON.stringify(payload));
  };

  const clearResult = () => {
    localStorage.removeItem(RESULT_KEY);
    setResult(null);
    setRawScores({ ...EMPTY_SCORES });
  };

  const resetQuiz = () => {
    setQuizStep(0);
    setQuizStage('faculty');
    setScores({ ...EMPTY_SCORES });
    setSelected(null);
    setSelectedFaculty(null);
    setSelectedProgram(null);
    setProgramAnswers([]);
  };

  const startQuiz = () => {
    resetQuiz();
    navigate(ROUTES.quiz);
  };

  const handleResume = () => {
    if (!saved) return;
    setQuizStep(saved.quizStep);
    setScores(saved.scores);
    setSelected(null);
  };

  const handleStartFresh = () => {
    clear();
    clearResult();
    resetQuiz();
  };

  const handleNext = () => {
    if (selected === null) return;

    if (quizStage === 'faculty') {
      const optScores = questions[quizStep].options[selected].scores;
      const newScores = { ...scores };
      for (const k in optScores) newScores[k] = (newScores[k] || 0) + optScores[k];
      setScores(newScores);
      setSelected(null);

      if (quizStep < questions.length - 1) {
        const nextStep = quizStep + 1;
        setQuizStep(nextStep);
        save(nextStep, newScores);
      } else {
        const ranked = faculties
          .map(f => {
            let s = 0;
            for (const k in f.scores) s += f.scores[k] * (newScores[k] || 0);
            return { f, s };
          })
          .sort((a, b) => b.s - a.s);

        const topFaculty = ranked[0].f;
        setSelectedFaculty(topFaculty);
        setRawScores(newScores);
        setQuizStep(0);
        setQuizStage('program');
        setSelected(null);
        clear();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      const programQs = programQuestions[selectedFaculty.id];
      const selectedOption = programQs[quizStep].options[selected];
      const selectedProgramName = selectedOption.program;
      setSelectedProgram(selectedProgramName);
      setProgramAnswers((prev) => {
        const next = [...prev];
        next[quizStep] = selectedProgramName;
        return next;
      });
      setSelected(null);

      if (quizStep < programQs.length - 1) {
        setQuizStep(quizStep + 1);
      } else {
        const finalProgram = Object.entries(
          programAnswers.reduce((acc, program) => {
            if (!program) return acc;
            acc[program] = (acc[program] || 0) + 1;
            return acc;
          }, { [selectedProgramName]: 1 })
        )
          .sort((a, b) => b[1] - a[1])
          .map(([program]) => program)[0];

        const finalResult = {
          top: selectedFaculty,
          selectedProgram: finalProgram,
          second: null,
          third: null,
        };

        setResult(finalResult);
        saveResult(finalResult, rawScores);
        navigate(ROUTES.result);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handleBack = () => {
    if (quizStep > 0) {
      setQuizStep(quizStep - 1);
      setSelected(null);
    } else if (quizStage === 'program') {
      setQuizStage('faculty');
      setQuizStep(questions.length - 1);
      setSelectedFaculty(null);
      setSelectedProgram(null);
      setProgramAnswers([]);
      setSelected(null);
    }
  };

  return (
    <div className="min-h-screen bg-brand-cream text-neutral-900">
      <ScrollToTop />
      <Navbar onStartQuiz={startQuiz} />

      <main className="flex-1">
        <Routes>
          <Route
            path={ROUTES.home}
            element={<Home onStartQuiz={startQuiz} onViewFaculty={setModalFaculty} />}
          />
          <Route
            path={ROUTES.browse}
            element={<Browse onViewFaculty={setModalFaculty} />}
          />
          <Route
            path={ROUTES.discover}
            element={<Discover onStartQuiz={startQuiz} onViewFaculty={setModalFaculty} />}
          />
          <Route
            path={ROUTES.quiz}
            element={
              <Quiz
                quizStep={quizStep}
                quizStage={quizStage}
                selectedFaculty={selectedFaculty}
                selected={selected}
                setSelected={setSelected}
                onNext={handleNext}
                onBack={handleBack}
                savedProgress={saved}
                onResume={handleResume}
                onStartFresh={handleStartFresh}
              />
            }
          />
          <Route
            path={ROUTES.result}
            element={
              result ? (
                <Result
                  result={result}
                  rawScores={rawScores}
                  onViewFaculty={setModalFaculty}
                  onRetake={startQuiz}
                  onBrowse={() => navigate(ROUTES.browse)}
                />
              ) : (
                <Navigate to={ROUTES.quiz} replace />
              )
            }
          />
          <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
        </Routes>
      </main>

      <FacultyModal faculty={modalFaculty} onClose={() => setModalFaculty(null)} />
      <Chatbot />
      <Footer />
    </div>
  );
}
