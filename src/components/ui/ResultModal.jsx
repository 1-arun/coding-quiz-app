import { CheckCircle2, RotateCcw, LayoutDashboard, X } from "lucide-react";
import { useEffect, useRef } from "react";

export default function ResultModal({ result, onClose, onRetry, onDashboard }) {
  const dialogRef = useRef(null);
  const triggerRef = useRef(document.activeElement);
  const percentage =
    result.total > 0 ? Math.round((result.score / result.total) * 100) : 0;
  const passed = percentage >= 70;

  useEffect(() => {
    const prev = triggerRef.current;
    // Focus the dialog for keyboard users
    dialogRef.current?.focus();
    return () => prev?.focus?.();
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quiz results"
      className="fixed inset-0 z-50 flex items-center justify-center overlay-backdrop px-4 backdrop-blur-xl"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="card-lg max-w-md w-full transform transition-all duration-300 ease-out motion-safe:animate-slideIn"
      >
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-red-500 via-orange-500 to-emerald-500" />
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-gray-400 transition-all duration-200 hover:-translate-y-0.5 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-white/5 dark:hover:text-gray-200"
          aria-label="Close results"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="p-6 sm:p-8">
          <div className="mb-5 flex items-center gap-3">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-2xl ${passed ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400"}`}
            >
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
                Quiz completed
              </p>
              <h2 className="text-2xl font-bold text-primary">Your score</h2>
            </div>
          </div>

          <div className="mb-6 rounded-2xl bg-surface-soft p-5 dark:bg-surface-strong">
            <div className="mb-2 flex items-end justify-between">
              <div>
                <p className="text-sm text-muted">Correct answers</p>
                <p className="text-3xl font-black text-primary">
                  {result.score} / {result.total}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted">Accuracy</p>
                <p className="text-3xl font-black text-red-500">
                  {percentage}%
                </p>
              </div>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-surface-strong dark:bg-surface-soft/70">
              <div
                className="h-full rounded-full bg-gradient-to-r from-red-500 to-orange-500 transition-all duration-500"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>

          <div className="mb-6 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-2xl border border-muted bg-surface p-4 dark:bg-surface-strong">
              <p className="text-muted">Status</p>
              <p
                className={`mt-1 font-semibold ${passed ? "text-emerald-500" : "text-amber-500"}`}
              >
                {passed ? "Passed" : "Needs review"}
              </p>
            </div>
            <div className="rounded-2xl border border-muted bg-surface p-4 dark:bg-surface-strong">
              <p className="text-muted">Questions</p>
              <p className="mt-1 font-semibold text-primary dark:text-white">
                {result.total}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={onRetry}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-surface-soft px-4 py-3 font-semibold text-primary transition-all duration-200 hover:-translate-y-0.5 hover:bg-surface dark:bg-surface-strong dark:text-white dark:hover:bg-surface"
            >
              <RotateCcw className="h-4 w-4" />
              Retry quiz
            </button>
            <button
              onClick={onDashboard}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-red-600 to-orange-500 px-4 py-3 font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-red-500/20"
            >
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
