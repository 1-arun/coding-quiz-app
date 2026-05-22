import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useQuiz from "../context/useQuiz";
import useToast from "../components/ui/useToast";
import ResultModal from "../components/ui/ResultModal";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import Button from "../components/ui/Button";
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export default function QuizPage() {
  const { id: quizId } = useParams();
  const navigate = useNavigate();
  const { quizzes, submitQuiz } = useQuiz();
  const { addToast } = useToast();
  const quiz = quizzes.find((q) => q.id === quizId);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 180);
    return () => window.clearTimeout(timer);
  }, []);

  // Keyboard interactions: Enter/Space selects, Arrow keys navigate
  useEffect(() => {
    const handleKey = (e) => {
      if (!quiz) return;
      if (e.key === "ArrowRight") {
        setCurrentIdx((c) => Math.min(c + 1, quiz.questions.length - 1));
      }
      if (e.key === "ArrowLeft") {
        setCurrentIdx((c) => Math.max(c - 1, 0));
      }
      if (e.key === "Enter" || e.key === " ") {
        const active = document.activeElement;
        if (active?.dataset?.option !== undefined) {
          const opt = Number(active.dataset.option);
          setAnswers((prev) => {
            const next = [...prev];
            next[currentIdx] = opt;
            return next;
          });
        }
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [currentIdx, answers, quiz]);

  useEffect(() => {
    if (!quiz) {
      // If quiz not found, redirect to dashboard
      navigate("/dashboard");
    }
  }, [quiz, navigate]);

  if (!quiz) return null;

  if (isLoading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8 bg-app">
        <div className="surface-panel flex items-center justify-center rounded-[2rem] p-10 sm:p-12">
          <LoadingSpinner size={48} />
        </div>
      </div>
    );
  }

  const question = quiz.questions[currentIdx];

  const selectOption = (optionIdx) => {
    const newAnswers = [...answers];
    newAnswers[currentIdx] = optionIdx;
    setAnswers(newAnswers);
  };

  const goNext = () => {
    if (currentIdx < quiz.questions.length - 1) {
      setCurrentIdx((c) => c + 1);
    }
  };

  const goPrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx((c) => c - 1);
    }
  };

  const handleSubmit = () => {
    const res = submitQuiz(quizId, answers);
    setResult(res);
    setShowResult(true);
    addToast("Quiz submitted! Check your results.", "success");
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8 bg-app">
      <div className="mb-6 card sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-red-500">
              Quiz session
            </p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-primary sm:text-3xl">
              {quiz.title}
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-surface-soft px-4 py-2 text-sm font-medium text-primary dark:bg-surface-strong dark:text-white/80">
            <Sparkles className="h-4 w-4 text-red-500" />
            {quiz.category}
          </div>
        </div>

        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between text-sm text-muted">
            <span>Progress</span>
            <span>
              {currentIdx + 1} / {quiz.questions.length}
            </span>
          </div>
          <div className="h-2 rounded-full bg-surface-strong dark:bg-surface-soft/70">
            <div
              className="h-full rounded-full bg-gradient-to-r from-red-500 to-orange-500 transition-all duration-300"
              style={{
                width: `${((currentIdx + 1) / quiz.questions.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>

      <div className="card-lg sm:p-8">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-surface-soft px-4 py-2 text-sm font-medium text-primary dark:bg-surface-strong dark:text-white/80">
          Question {currentIdx + 1} of {quiz.questions.length}
        </div>
        <p className="mb-6 text-lg leading-8 text-primary sm:text-xl">
          {question.question}
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          {question.options.map((opt, i) => (
            <button
              key={i}
              data-option={i}
              onClick={() => selectOption(i)}
              className={`rounded-3xl border px-4 py-4 text-left transition-all duration-200 focus-visible:ring-4 focus-visible:ring-red-500/10 ${answers[currentIdx] === i ? "border-red-500 bg-red-50 text-slate-950 shadow-lg shadow-red-500/10 dark:border-red-500/50 dark:bg-red-900/20 dark:text-white" : "border-muted bg-surface text-primary shadow-sm hover:border-red-300 hover:bg-red-50 dark:border-white/10 dark:bg-surface-strong dark:text-gray-100 dark:hover:bg-surface"}`}
            >
              {opt}
            </button>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Button
            variant="secondary"
            size="md"
            onClick={goPrev}
            disabled={currentIdx === 0}
            className="w-full sm:w-auto"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>
          {currentIdx < quiz.questions.length - 1 ? (
            <Button
              variant="primary"
              size="md"
              onClick={goNext}
              disabled={answers[currentIdx] === undefined}
              className="w-full sm:w-auto"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              variant="primary"
              size="md"
              onClick={handleSubmit}
              disabled={answers.length < quiz.questions.length}
              className="w-full sm:w-auto"
            >
              Submit
              <CheckCircle2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      {showResult && result && (
        <ResultModal
          result={result}
          onClose={() => setShowResult(false)}
          onRetry={() => {
            setCurrentIdx(0);
            setAnswers([]);
            setShowResult(false);
          }}
          onDashboard={() => navigate("/dashboard")}
        />
      )}
    </div>
  );
}
