export default function LeaderboardRow({ entry, rank }) {
  const medalStyles = [
    "bg-amber-500/15 text-amber-500",
    "bg-slate-400/15 text-slate-500",
    "bg-orange-500/15 text-orange-500",
  ];

  return (
    <div className="card card-hover flex items-center gap-3 p-4">
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-sm font-black ${medalStyles[rank] || "bg-red-500/10 text-red-500"}`}
      >
        {rank + 1}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="truncate font-semibold text-primary">{entry.name}</p>
          <span className="badge-pill">{entry.streak} day streak</span>
        </div>
        <p className="mt-1 text-xs text-muted">
          {entry.quizzesCompleted} quizzes completed · {entry.accuracy}%
          accuracy
        </p>
      </div>
      <div className="text-right">
        <p className="text-lg font-black text-primary">{entry.points}</p>
        <p className="text-xs text-muted">pts</p>
      </div>
    </div>
  );
}
