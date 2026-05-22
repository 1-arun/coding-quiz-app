export default function StatCard({ icon: Icon, label, value, helper }) {
  return (
    <article className="card card-hover flex h-full flex-col justify-between p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500/15 to-orange-400/15 text-red-600 shadow-[0_18px_40px_-28px_rgba(239,68,68,0.35)] dark:from-red-500/15 dark:to-orange-500/15">
          <Icon className="h-5 w-5" />
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-muted">
          Stats
        </span>
      </div>
      <div>
        <p className="text-[1.95rem] font-black tracking-tight text-primary sm:text-[2.2rem]">
          {value}
        </p>
        <p className="mt-1 text-sm font-medium text-muted">{label}</p>
        {helper ? (
          <p className="mt-2 text-xs leading-5 text-muted">{helper}</p>
        ) : null}
      </div>
    </article>
  );
}
