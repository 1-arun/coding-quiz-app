import { useState, useEffect, useCallback } from "react";
import quizzes from "../data/mockQuizzes";
import { QuizContext } from "./QuizContextValue";

const STORAGE_KEY = "quizProgress";
const STATS_KEY = "quizStats";

function loadFromStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

export function QuizProvider({ children }) {
  // { [quizId]: { answers: [...], score, completed, timestamp } }
  const [progress, setProgress] = useState(() =>
    loadFromStorage(STORAGE_KEY, {}),
  );

  // Global totals
  const [stats, setStats] = useState(() =>
    loadFromStorage(STATS_KEY, {
      totalAnswered: 0,
      totalCorrect: 0,
      totalWrong: 0,
    }),
  );

  const [searchQuery, setSearchQuery] = useState("");

  // Persist progress
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  // Persist stats
  useEffect(() => {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  }, [stats]);

  // Submit quiz answers for a given quizId
  const submitQuiz = useCallback((quizId, answers) => {
    const quiz = quizzes.find((q) => q.id === quizId);
    if (!quiz) return;

    let correct = 0;
    quiz.questions.forEach((q, i) => {
      if (answers[i] === q.answer) correct++;
    });
    const wrong = quiz.questions.length - correct;

    const result = {
      answers,
      score: correct,
      total: quiz.questions.length,
      completed: true,
      timestamp: Date.now(),
    };

    setProgress((prev) => ({ ...prev, [quizId]: result }));
    setStats((prev) => ({
      totalAnswered: prev.totalAnswered + quiz.questions.length,
      totalCorrect: prev.totalCorrect + correct,
      totalWrong: prev.totalWrong + wrong,
    }));

    return result;
  }, []);

  const clearStats = useCallback(() => {
    setProgress({});
    setStats({ totalAnswered: 0, totalCorrect: 0, totalWrong: 0 });
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(STATS_KEY);
  }, []);

  // Filtered quizzes based on search
  const filteredQuizzes = searchQuery.trim()
    ? quizzes.filter(
        (q) =>
          q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          q.category.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : quizzes;

  const completedCount = Object.values(progress).filter(
    (p) => p.completed,
  ).length;
  const accuracy =
    stats.totalAnswered > 0
      ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100)
      : 0;

  return (
    <QuizContext.Provider
      value={{
        quizzes,
        filteredQuizzes,
        progress,
        stats,
        completedCount,
        accuracy,
        searchQuery,
        setSearchQuery,
        submitQuiz,
        clearStats,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}
