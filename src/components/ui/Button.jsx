export default function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}) {
  const variants = {
    primary:
      "bg-gradient-to-r from-orange-500 via-red-500 to-orange-500 text-white shadow-[0_18px_50px_-30px_rgba(249,115,22,0.35)] hover:shadow-[0_22px_70px_-35px_rgba(249,115,22,0.4)]",
    secondary:
      "bg-surface/95 text-primary border border-muted hover:bg-surface dark:bg-[rgba(255,255,255,0.05)] dark:text-slate-100 dark:border-white/10 dark:hover:bg-[rgba(255,255,255,0.08)]",
    ghost:
      "bg-transparent text-primary hover:bg-surface/90 dark:hover:bg-white/5",
    outline:
      "bg-surface text-primary border border-muted hover:bg-surface-soft dark:bg-[rgba(255,255,255,0.05)] dark:text-slate-100 dark:border-white/10 dark:hover:bg-[rgba(255,255,255,0.08)]",
  };

  const sizes = {
    sm: "px-3 py-2 text-sm",
    md: "px-4 py-3 text-sm",
    lg: "px-5 py-3 text-base",
  };

  return (
    <button
      className={`btn ${variants[variant] ?? variants.primary} ${sizes[size] ?? sizes.md} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
