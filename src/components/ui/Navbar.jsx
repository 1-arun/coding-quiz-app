import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Star,
  ChevronDown,
  Trash2,
  LogOut,
  BarChart2,
  X,
  Menu,
} from "lucide-react";
import useAuth from "../../context/useAuth";
import useQuiz from "../../context/useQuiz";
import useDarkMode from "../../hooks/useDarkMode";
import ConfirmModal from "./ConfirmModal";
import SearchBar from "./SearchBar";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const { user, logout } = useAuth();
  const {
    stats,
    completedCount,
    accuracy,
    searchQuery,
    setSearchQuery,
    clearStats,
  } = useQuiz();
  const [isDark, toggleDark] = useDarkMode();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [confirmModal, setConfirmModal] = useState(null);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Close on Escape key
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setDropdownOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const totalPoints = stats.totalCorrect * 10;
  const initials = user?.name ? user.name.slice(0, 2).toUpperCase() : "?";

  const handleLogout = () => {
    setConfirmModal({
      title: "Logout",
      message: "Are you sure you want to logout?",
      onConfirm: () => {
        logout();
        navigate("/login");
        setDropdownOpen(false);
        setConfirmModal(null);
      },
    });
  };

  const handleClearStats = () => {
    setConfirmModal({
      title: "Clear Stats",
      message:
        "This will reset all your quiz progress and stats. Are you sure?",
      onConfirm: () => {
        clearStats();
        setDropdownOpen(false);
        setConfirmModal(null);
      },
    });
  };

  const handleDeleteAccount = () => {
    setConfirmModal({
      title: "Delete Account",
      message:
        "This will permanently delete your account and all data. Are you sure?",
      onConfirm: () => {
        clearStats();
        logout();
        navigate("/login");
        setConfirmModal(null);
      },
    });
  };

  if (!user) return null;

  return (
    <>
      <nav className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-xl dark:bg-[rgba(7,17,31,0.92)] dark:border-white/10">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Logo */}
          <div className="flex shrink-0 items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-red-500 to-orange-400 text-white shadow-lg shadow-red-500/20">
              <span className="text-lg font-extrabold tracking-tight">D</span>
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Dev<span className="text-orange-600">Quiz</span>
            </span>
          </div>

          {/* Search — desktop */}
          <div className="hidden flex-1 max-w-xl md:block">
            <SearchBar
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Right side controls */}
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-1.5 rounded-2xl border border-yellow-200/70 bg-yellow-50/90 px-3 py-1.5 backdrop-blur-xl dark:border-yellow-800/40 dark:bg-yellow-900/20 sm:flex">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-semibold text-yellow-700 dark:text-yellow-400">
                {totalPoints} pts
              </span>
            </div>

            <ThemeToggle isDark={isDark} onToggle={toggleDark} />

            <div className="hidden sm:flex items-center gap-2 rounded-2xl bg-white/90 px-3 py-1.5 text-sm text-slate-700 shadow-sm dark:bg-[rgba(255,255,255,0.05)] dark:text-slate-200 dark:border-white/10">
              <span className="font-medium">Theme</span>
              <span className="rounded-full bg-white/80 px-2 py-1 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-100">
                {isDark ? "Dark" : "Light"}
              </span>
            </div>

            {/* Avatar + Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen((v) => !v)}
                aria-expanded={dropdownOpen}
                aria-haspopup="menu"
                className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/95 px-2.5 py-1.5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50 dark:border-white/10 dark:bg-[rgba(255,255,255,0.06)] dark:hover:bg-[rgba(255,255,255,0.08)]"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-gradient-to-br from-red-400 to-red-600 text-sm font-black text-white shadow-sm">
                  {initials}
                </div>
                <span className="hidden max-w-[110px] truncate text-sm font-medium text-slate-900 dark:text-gray-300 sm:block">
                  {user.name}
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-slate-400 transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
                />
              </button>

              {/* Dropdown panel */}
              {dropdownOpen && (
                <div className="absolute right-0 mt-3 w-72 origin-top-right rounded-3xl border border-slate-200 bg-surface p-3 shadow-soft backdrop-blur-2xl dark:border-white/10 dark:bg-surface-soft">
                  {/* Header */}
                  <div className="mb-3 rounded-2xl bg-white/90 px-4 py-3 dark:bg-surface-strong/80">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                      Welcome back
                    </p>
                    <p className="truncate font-semibold text-slate-900 dark:text-white">
                      {user.name}
                    </p>
                    <div className="mt-2 flex gap-3 text-xs text-slate-500 dark:text-slate-400">
                      <span>{completedCount} quizzes</span>
                      <span>{accuracy}% accuracy</span>
                    </div>
                  </div>

                  <button
                    onClick={handleClearStats}
                    className="flex w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-sm text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-surface-soft dark:text-gray-300 dark:hover:bg-surface-strong/70"
                  >
                    <BarChart2 className="h-4 w-4 text-blue-500" />
                    Clear Stats
                  </button>
                  <button
                    onClick={handleDeleteAccount}
                    className="flex w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-sm text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-surface-soft dark:text-gray-300 dark:hover:bg-surface-strong/70"
                  >
                    <Trash2 className="h-4 w-4 text-orange-500" />
                    Delete Account
                  </button>
                  <div className="my-2 border-t border-gray-100 dark:border-white/10" />
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-sm font-medium text-red-600 transition-all duration-200 hover:-translate-y-0.5 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-2xl border border-slate-200 bg-white/90 shadow-sm dark:border-white/10 dark:bg-[rgba(255,255,255,0.06)] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile search panel */}
        {mobileOpen && (
          <div className="border-t border-muted bg-surface/95 px-4 py-3 backdrop-blur-xl dark:bg-[rgba(7,17,31,0.92)] md:hidden">
            <SearchBar
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        )}
      </nav>

      {/* Confirm Modal */}
      {confirmModal && (
        <ConfirmModal
          title={confirmModal.title}
          message={confirmModal.message}
          onConfirm={confirmModal.onConfirm}
          onCancel={() => setConfirmModal(null)}
        />
      )}
    </>
  );
}
