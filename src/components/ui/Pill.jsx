export default function Pill({ active = false, count, label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`pill-chip ${active ? "pill-chip-active border-orange-200" : "hover:border-slate-300 hover:bg-surface"}`.trim()}
    >
      <span>{label}</span>
      <span
        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-tight ${active ? "bg-orange-50 text-orange-700" : "bg-white/90 text-slate-600 dark:bg-white/10 dark:text-slate-300"}`}
      >
        {count}
      </span>
    </button>
  );
}
