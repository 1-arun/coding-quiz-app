import { Search } from "lucide-react";

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search quizzes…",
  className = "",
}) {
  return (
    <label className={`relative block ${className}`.trim()}>
      <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="input-field h-11 pl-11 pr-4 text-sm"
      />
    </label>
  );
}
