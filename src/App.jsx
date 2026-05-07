import { useState } from 'react';

import Navbar       from './components/Navbar';
import Footer       from './components/Footer';
import FacultyModal from './components/FacultyModal';

import Home     from './pages/Home';
import Browse   from './pages/Browse';
import Discover from './pages/Discover';
import Quiz     from './pages/Quiz';
import Result   from './pages/Result';

import { questions }        from './data/questions';
import { programQuestions } from './data/programQuestions';
import { faculties }        from './data/faculties';
import { useQuizProgress }  from './hooks/useQuizProgress';

const EMPTY_SCORES = { tech: 0, math: 0, science: 0, business: 0, social: 0, arts: 0 };

export default function App() {
  const [page,         setPage]         = useState('home');
  const [quizStep,     setQuizStep]     = useState(0);
  const [quizStage,    setQuizStage]    = useState('faculty'); // 'faculty' or 'program'
  const [scores,       setScores]       = useState({ ...EMPTY_SCORES });
  const [selected,     setSelected]     = useState(null);
  const [result,       setResult]       = useState(null);
  const [rawScores,    setRawScores]    = useState({ ...EMPTY_SCORES });
  const [modalFaculty, setModalFaculty] = useState(null);
  const [selectedFaculty, setSelectedFaculty] = useState(null); // Faculty selected in stage 1
  const [selectedProgram, setSelectedProgram] = useState(null); // Program selected in stage 2
  const [programAnswers, setProgramAnswers] = useState([]); // Track all selected programs during stage 2

  const { saved, save, clear } = useQuizProgress();

  const navigate = (p) => {
    if (p === 'quiz') resetQuiz();
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetQuiz = () => {
    setQuizStep(0);
    setQuizStage('faculty');
    setScores({ ...EMPTY_SCORES });
    setSelected(null);
    setResult(null);
    setRawScores({ ...EMPTY_SCORES });
    setSelectedFaculty(null);
    setSelectedProgram(null);
    setProgramAnswers([]);
  };

  const handleResume = () => {
    if (!saved) return;
    setQuizStep(saved.quizStep);
    setScores(saved.scores);
    setSelected(null);
  };

  const handleStartFresh = () => {
    clear();
    resetQuiz();
  };

  const handleNext = () => {
    if (selected === null) return;

    if (quizStage === 'faculty') {
      // Stage 1: Faculty selection quiz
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
        // Faculty quiz complete - rank faculties and move to program quiz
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
        setQuizStep(0); // Reset to question 0 for program quiz
        setQuizStage('program');
        setSelected(null);
        clear();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      // Stage 2: Program selection quiz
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
        // Program quiz complete - choose the program with the most selected answers
        const finalProgram = Object.entries(
          programAnswers.reduce((acc, program) => {
            if (!program) return acc;
            acc[program] = (acc[program] || 0) + 1;
            return acc;
          }, { [selectedProgramName]: 1 })
        )
          .sort((a, b) => b[1] - a[1])
          .map(([program]) => program)[0];

        setResult({
          top: selectedFaculty,
          selectedProgram: finalProgram,
          second: null,
          third: null,
        });
        setPage('result');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handleBack = () => {
    if (quizStep > 0) {
      setQuizStep(quizStep - 1);
      setSelected(null);
    } else if (quizStage === 'program') {
      // Go back to faculty quiz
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
      <Navbar page={page} navigate={navigate} />

      <main className="flex-1">
        {page === 'home'     && <Home     navigate={navigate} onViewFaculty={setModalFaculty} />}
        {page === 'browse'   && <Browse   onViewFaculty={setModalFaculty} />}
        {page === 'discover' && <Discover navigate={navigate} onViewFaculty={setModalFaculty} />}
        {page === 'quiz'   && (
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
        )}
        {page === 'result' && (
          <Result
            result={result}
            rawScores={rawScores}
            onViewFaculty={setModalFaculty}
            onRetake={() => navigate('quiz')}
            onBrowse={() => navigate('browse')}
          />
        )}
      </main>

      <FacultyModal faculty={modalFaculty} onClose={() => setModalFaculty(null)} />
      <Footer />
    </div>
  );
}
