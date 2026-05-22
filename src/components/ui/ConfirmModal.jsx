import { useEffect } from "react";
import { X } from "lucide-react";

export default function ConfirmModal({ title, message, onConfirm, onCancel }) {
  // Close on Escape key
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onCancel]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overlay-backdrop backdrop-blur-sm">
      <div className="relative w-full max-w-sm rounded-xl bg-surface p-6 shadow-lg dark:bg-surface">
        {/* Close button */}
        <button
          onClick={onCancel}
          className="absolute right-3 top-3 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
        >
          <X className="h-5 w-5" />
        </button>
        <h2 className="mb-2 text-xl font-semibold text-primary">{title}</h2>
        <p className="mb-4 text-sm text-muted">{message}</p>
        <div className="flex justify-end space-x-3">
          <button
            onClick={onCancel}
            className="rounded px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-surface-strong"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="rounded bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
