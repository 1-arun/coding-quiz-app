module.exports = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        app: "#f5f7fb",
        surface: "#ffffff",
        "surface-soft": "#f8fafc",
        "surface-strong": "#e7edf7",
        border: "#e2e8f0",
        muted: "#475569",
        primary: {
          900: "#0f172a",
          700: "#334155",
        },
        danger: {
          500: "#ef4444",
          600: "#dc2626",
        },
        accent: {
          500: "#f97316",
          600: "#ea580c",
        },
        "surface-dark": "#0f1d33",
        "surface-soft-dark": "#0b1728",
        "surface-strong-dark": "#13233d",
      },
      boxShadow: {
        soft: "0 24px 80px -40px rgba(15, 23, 42, 0.16)",
        card: "0 24px 60px -24px rgba(15, 23, 42, 0.12)",
        glow: "0 18px 45px -28px rgba(249, 115, 22, 0.22)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
