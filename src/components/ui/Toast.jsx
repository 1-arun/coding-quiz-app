import { useState, useEffect, useCallback } from "react";
import { CheckCircle, XCircle, Info, AlertTriangle, X } from "lucide-react";
import { ToastContext } from "./ToastContext";

const icons = {
  success: <CheckCircle className="h-5 w-5 text-emerald-500" />,
  error: <XCircle className="h-5 w-5 text-red-500" />,
  info: <Info className="h-5 w-5 text-blue-500" />,
  warning: <AlertTriangle className="h-5 w-5 text-yellow-500" />,
};

const bgColors = {
  success:
    "border-emerald-200 bg-emerald-50 dark:border-emerald-800/50 dark:bg-emerald-900/20",
  error: "border-red-200 bg-red-50 dark:border-red-800/50 dark:bg-red-900/20",
  info: "border-blue-200 bg-blue-50 dark:border-blue-800/50 dark:bg-blue-900/20",
  warning:
    "border-yellow-200 bg-yellow-50 dark:border-yellow-800/50 dark:bg-yellow-900/20",
};

function Toast({ id, type = "info", message, onRemove }) {
  useEffect(() => {
    const timer = setTimeout(() => onRemove(id), 3500);
    return () => clearTimeout(timer);
  }, [id, onRemove]);

  return (
    <div
      className={`flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.55)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 ${bgColors[type]}`}
      style={{ animation: "slideIn 0.3s ease-out" }}
    >
      {icons[type]}
      <p className="flex-1 text-sm font-medium text-gray-800 dark:text-gray-200">
        {message}
      </p>
      <button
        onClick={() => onRemove(id)}
        className="rounded-full p-1 text-gray-400 transition-colors hover:bg-black/5 hover:text-gray-600 dark:hover:bg-white/5 dark:hover:text-gray-300"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = "info") => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      {/* Toast container */}
      <div className="fixed bottom-4 right-4 z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2 sm:w-full">
        {toasts.map((t) => (
          <Toast key={t.id} {...t} onRemove={removeToast} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}
