export function DashboardContainer({ children, className = "" }) {
  return (
    <div
      className={`dashboard-shell relative overflow-hidden px-4 py-6 sm:px-6 lg:px-8 ${className}`.trim()}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(239,68,68,0.08),transparent_32%),radial-gradient(circle_at_top_right,rgba(15,23,42,0.03),transparent_30%),linear-gradient(to_bottom,rgba(255,255,255,0.18),transparent_24%)] dark:bg-[radial-gradient(circle_at_top_left,rgba(239,68,68,0.10),transparent_28%),radial-gradient(circle_at_top_right,rgba(255,255,255,0.05),transparent_26%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-300/40 to-transparent dark:via-red-500/20" />
      <div className="relative z-10 mx-auto max-w-7xl">{children}</div>
    </div>
  );
}

export function DashboardGrid({ children, className = "" }) {
  return (
    <div
      className={`dashboard-grid xl:grid-cols-12 xl:items-start ${className}`.trim()}
    >
      {children}
    </div>
  );
}

export function DashboardMain({ children, className = "" }) {
  return (
    <main className={`dashboard-main xl:col-span-8 ${className}`.trim()}>
      {children}
    </main>
  );
}

export function DashboardSide({ children, className = "" }) {
  return (
    <aside className={`dashboard-side xl:col-span-4 ${className}`.trim()}>
      {children}
    </aside>
  );
}

export function DashboardSection({
  eyebrow,
  title,
  description,
  actions,
  children,
  className = "",
}) {
  return (
    <section className={`card-lg card-hover ${className}`.trim()}>
      {(eyebrow || title || description || actions) && (
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            {eyebrow ? (
              <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-red-500">
                {eyebrow}
              </p>
            ) : null}
            {title ? (
              <h2 className="text-[1.35rem] font-bold tracking-tight text-primary sm:text-[1.5rem]">
                {title}
              </h2>
            ) : null}
            {description ? (
              <p className="max-w-2xl text-sm leading-6 text-muted">
                {description}
              </p>
            ) : null}
          </div>
          {actions ? <div className="shrink-0">{actions}</div> : null}
        </div>
      )}
      {children}
    </section>
  );
}

export function DashboardPanel({ children, className = "" }) {
  return <div className={`card ${className}`.trim()}>{children}</div>;
}
