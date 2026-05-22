import { ChevronRight, BookOpen, Clock3, CheckCircle2 } from "lucide-react";
import Button from "./Button";

export default function QuizCard({ quiz, completed, onStart }) {
  return (
    <article className="card card-hover group h-full p-5">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-red-600">
            {quiz.category}
          </p>
          <h3 className="mt-2 text-[1.05rem] font-semibold tracking-tight text-primary sm:text-[1.15rem]">
            {quiz.title}
          </h3>
        </div>
        <div className="flex flex-col items-end gap-2">
          <span className="badge-pill">{quiz.difficulty}</span>
          {completed ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 shadow-sm dark:text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Completed
            </span>
          ) : null}
        </div>
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-4 text-sm text-primary/70">
        <span className="inline-flex items-center gap-1.5">
          <BookOpen className="h-4 w-4" /> {quiz.questions.length} questions
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock3 className="h-4 w-4" /> Quick challenge
        </span>
      </div>

      <div className="mb-5 overflow-hidden rounded-3xl border border-muted bg-surface-soft px-4 py-4 shadow-inner dark:bg-surface-strong">
        <div className="flex items-center justify-between text-sm text-muted">
          <span>Progress</span>
          <span
            className={`font-semibold ${completed ? "text-emerald-400" : "text-primary"}`}
          >
            {completed ? "Completed" : "Not started"}
          </span>
        </div>
        <div className="mt-3 h-2 rounded-full bg-surface-strong/70 dark:bg-surface-soft/60">
          <div
            className={`h-full rounded-full transition-all duration-300 ease-out ${completed ? "bg-emerald-500" : "bg-gradient-to-r from-red-500 via-orange-500 to-amber-400"}`}
            style={{ width: completed ? "100%" : "18%" }}
          />
        </div>
      </div>

      <Button variant="primary" className="w-full gap-2" onClick={onStart}>
        {completed ? "Review quiz" : "Start quiz"}
        <ChevronRight className="h-4 w-4" />
      </Button>
    </article>
  );
}
