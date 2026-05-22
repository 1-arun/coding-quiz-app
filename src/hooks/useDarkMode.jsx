import { useLayoutEffect, useState } from "react";

export default function useDarkMode() {
  const [isDark, setIsDark] = useState(() => {
    try {
      const stored = localStorage.getItem("devquiz-theme");
      if (stored) return stored === "dark";
      return (
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
      );
    } catch {
      return false;
    }
  });

  // Use layout effect to avoid flash-of-unstyled (FOUC) when toggling
  useLayoutEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    try {
      root.style.colorScheme = isDark ? "dark" : "light";
      // Apply class to both html and body to support different selector usages
      if (isDark) {
        root.classList.add("dark");
        body.classList.add("dark");
        root.setAttribute("data-theme", "dark");
        localStorage.setItem("devquiz-theme", "dark");
      } else {
        root.classList.remove("dark");
        body.classList.remove("dark");
        root.setAttribute("data-theme", "light");
        localStorage.setItem("devquiz-theme", "light");
      }
    } catch {
      // ignore
    }
  }, [isDark]);

  const toggle = () => setIsDark((v) => !v);
  return [isDark, toggle];
}
