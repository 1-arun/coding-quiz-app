import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Sparkles,
  Trophy,
  BookOpen,
  CheckCircle2,
  Clock3,
  TrendingUp,
} from "lucide-react";
import useAuth from "../context/useAuth";
import useQuiz from "../context/useQuiz";
import { categories, quizzes } from "../data/mockQuizzes";
import mockLeaderboard from "../data/mockLeaderboard";
import {
  DashboardContainer,
  DashboardGrid,
  DashboardMain,
  DashboardSide,
  DashboardSection,
} from "../components/layout/DashboardLayout";
import StatCard from "../components/ui/StatCard";
import QuizCard from "../components/ui/QuizCard";
import LeaderboardRow from "../components/ui/LeaderboardRow";
import Pill from "../components/ui/Pill";
import Button from "../components/ui/Button";

function CategoryChip({ label, count, active, onClick }) {
  return <Pill active={active} label={label} count={count} onClick={onClick} />;
}

function DashboardSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 bg-app">
      <div className="animate-pulse space-y-6">
        <div className="rounded-[2rem] border border-muted bg-surface p-6 backdrop-blur-xl sm:p-8 dark:bg-surface-soft">
          <div className="h-4 w-44 rounded-full bg-surface-strong dark:bg-surface-strong" />
          <div className="mt-4 h-10 w-72 rounded-2xl bg-surface-strong dark:bg-surface-strong" />
          <div className="mt-4 h-4 w-full max-w-xl rounded-full bg-surface-strong dark:bg-surface-strong" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-36 rounded-3xl bg-surface-strong dark:bg-surface-strong"
              />
            ))}
          </div>
        </div>
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.85fr)]">
          <div className="space-y-4">
            <div className="h-6 w-56 rounded-full bg-surface-strong dark:bg-surface-strong" />
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="h-72 rounded-[1.75rem] bg-surface-strong dark:bg-surface-strong"
                />
              ))}
            </div>
          </div>
          <div className="h-[32rem] rounded-[2rem] bg-surface-strong dark:bg-surface-strong" />
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    filteredQuizzes,
    stats,
    completedCount,
    accuracy,
    progress,
    searchQuery,
    setSearchQuery,
  } = useQuiz();
  const [activeCategory, setActiveCategory] = useState("All");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 220);
    return () => window.clearTimeout(timer);
  }, []);

  const categoryCounts = useMemo(() => {
    return categories.reduce(
      (accumulator, category) => {
        accumulator[category] = quizzes.filter(
          (quiz) => quiz.category === category,
        ).length;
        return accumulator;
      },
      { All: quizzes.length },
    );
  }, []);

  const visibleQuizzes = useMemo(
    () =>
      filteredQuizzes.filter(
        (quiz) => activeCategory === "All" || quiz.category === activeCategory,
      ),
    [filteredQuizzes, activeCategory],
  );

  const completedQuizIds = useMemo(
    () =>
      new Set(
        Object.entries(progress)
          .filter(([, value]) => value?.completed)
          .map(([id]) => id),
      ),
    [progress],
  );

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  return (
    <DashboardContainer>
      <DashboardGrid className="items-start">
        <DashboardMain className="space-y-6">
          <section className="card-lg card-hover relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-300/60 to-transparent dark:via-red-500/30" />
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.32em] text-orange-600 shadow-sm shadow-orange-200/80 dark:border-red-900/30 dark:bg-red-900/15 dark:text-red-100">
                  <Sparkles className="h-4 w-4" />
                  Coding Quiz Dashboard
                </div>
                <div className="space-y-4">
                  <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-[3rem] sm:leading-[1.03]">
                    Welcome back, {user?.name || "Explorer"}.
                  </h1>
                  <p className="max-w-xl text-base leading-7 text-slate-500 sm:text-sm">
                    Track your accuracy, revisit completed quizzes, and build
                    momentum across JavaScript, TypeScript, Python, and Go.
                  </p>
                </div>

                {searchQuery ? (
                  <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-surface-soft px-4 py-2 text-sm text-slate-700 shadow-sm dark:bg-surface-strong dark:text-white/90">
                    <Search className="h-4 w-4 text-orange-500" />
                    Filtering results for “{searchQuery}”
                  </p>
                ) : null}
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:w-[22rem] lg:grid-cols-2">
                <div className="card p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-muted">
                    Points
                  </p>
                  <p className="mt-3 text-3xl font-black tracking-tight text-primary">
                    {stats.totalCorrect * 10}
                  </p>
                  <p className="mt-2 text-sm text-muted">
                    Correct answer score
                  </p>
                </div>
                <div className="card p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-muted">
                    Accuracy
                  </p>
                  <p className="mt-3 text-3xl font-black tracking-tight text-primary">
                    {accuracy}%
                  </p>
                  <p className="mt-2 text-sm text-muted">Across all quizzes</p>
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                icon={BookOpen}
                label="Available quizzes"
                value={filteredQuizzes.length}
                helper="Visible after your search filter"
              />
              <StatCard
                icon={CheckCircle2}
                label="Completed quizzes"
                value={completedCount}
                helper="Stored in localStorage"
              />
              <StatCard
                icon={TrendingUp}
                label="Accuracy"
                value={`${accuracy}%`}
                helper="Based on submitted answers"
              />
              <StatCard
                icon={Clock3}
                label="Total answered"
                value={stats.totalAnswered}
                helper="Across all sessions"
              />
            </div>
          </section>

          <DashboardSection
            eyebrow="Quizzes"
            title="Choose your next challenge"
            description="Filter by category or use the search bar in the navbar."
            actions={
              <div className="flex items-center gap-3 text-sm text-muted">
                <div className="rounded-full border border-muted bg-surface px-3 py-2 shadow-[0_8px_18px_-16px_rgba(15,23,42,0.12)] dark:bg-surface-strong/90">
                  {visibleQuizzes.length} results
                </div>
                <div className="rounded-full border border-muted bg-surface px-3 py-2 shadow-[0_8px_18px_-16px_rgba(15,23,42,0.12)] dark:bg-surface-strong/90">
                  {completedCount} completed
                </div>
              </div>
            }
          >
            <div className="mb-4 flex gap-3 overflow-x-auto pb-1">
              <CategoryChip
                label="All"
                count={categoryCounts.All}
                active={activeCategory === "All"}
                onClick={() => setActiveCategory("All")}
              />
              {categories.map((category) => (
                <CategoryChip
                  key={category}
                  label={category}
                  count={categoryCounts[category]}
                  active={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                />
              ))}
            </div>

            {visibleQuizzes.length === 0 ? (
              <div className="card-lg text-center">
                <p className="text-lg font-semibold text-primary">
                  No quizzes match your current filters.
                </p>
                <p className="mt-2 text-sm text-muted">
                  Try a different category or clear your search query in the
                  navbar.
                </p>
                <Button
                  variant="secondary"
                  className="mt-6 w-full"
                  onClick={() => {
                    setActiveCategory("All");
                    setSearchQuery("");
                  }}
                >
                  Reset filters
                </Button>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {visibleQuizzes.map((quiz) => (
                  <QuizCard
                    key={quiz.id}
                    quiz={quiz}
                    completed={completedQuizIds.has(quiz.id)}
                    onStart={() => navigate(`/quiz/${quiz.id}`)}
                  />
                ))}
              </div>
            )}
          </DashboardSection>
        </DashboardMain>

        <DashboardSide className="space-y-4 xl:sticky xl:top-24">
          <DashboardSection
            eyebrow="Leaderboard"
            title="Top performers"
            description="Mock data for a premium dashboard feel."
            className="card-lg card-hover"
          >
            <div className="mb-4 flex items-center justify-between rounded-2xl border border-muted bg-surface px-4 py-3 shadow-sm dark:bg-surface-strong">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-muted">
                  Global ranking
                </p>
                <p className="text-sm font-medium text-primary">
                  Weekly performance
                </p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500 shadow-sm">
                <Trophy className="h-5 w-5" />
              </div>
            </div>

            <div className="space-y-3">
              {mockLeaderboard.map((entry, index) => (
                <LeaderboardRow key={entry.name} entry={entry} rank={index} />
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-muted bg-surface p-4 shadow-sm dark:bg-surface-strong">
              <p className="text-sm font-semibold text-primary">
                Completion badge
              </p>
              <p className="mt-1 text-sm leading-6 text-muted">
                Completed quizzes are marked on their cards and reflected in
                your dashboard stats.
              </p>
            </div>
          </DashboardSection>
        </DashboardSide>
      </DashboardGrid>
    </DashboardContainer>
  );
}
