import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../context/useAuth";
import Button from "../components/ui/Button";

export default function LoginPage() {
  const [name, setName] = useState("");
  const navigate = useNavigate();
  const { login, user } = useAuth();

  useEffect(() => {
    if (user) {
      navigate("/dashboard", { replace: true });
    }
  }, [user, navigate]);

  if (user) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      login(name.trim());
      navigate("/dashboard");
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-app px-4 py-10">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md surface-panel p-10 shadow-soft dark:bg-surface"
      >
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-red-500">
            DevQuiz
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-primary">
            Welcome to Dev Quiz
          </h2>
          <p className="mt-3 text-sm text-muted">
            Sign in to start practicing coding quizzes with progress tracking.
          </p>
        </div>
        <label
          className="block text-sm font-medium text-primary/80 dark:text-slate-200"
          htmlFor="name"
        >
          Enter your name
        </label>
        <input
          id="name"
          name="name"
          aria-label="Your name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-3 input-field"
          placeholder="Your name"
          required
        />
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="mt-6 w-full"
        >
          Enter
        </Button>
      </form>
    </div>
  );
}
