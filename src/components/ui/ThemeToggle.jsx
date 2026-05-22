import { Moon, Sun } from "lucide-react";

export default function ThemeToggle({ isDark, onToggle }) {
  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      onClick={onToggle}
      className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/95 text-slate-900 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-100 dark:border-white/10 dark:bg-[rgba(255,255,255,0.06)] dark:text-slate-100 dark:hover:bg-[rgba(255,255,255,0.08)]"
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-yellow-400" />
      ) : (
        <Moon className="h-4 w-4" />
      )}
    </button>
  );
}
