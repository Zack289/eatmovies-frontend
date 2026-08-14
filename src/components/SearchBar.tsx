import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSearch } from "@/hooks/useSearch";
import { SearchSuggestions } from "./SearchSuggestions";

export const SearchBar = ({ variant = "default" }: { variant?: "default" | "hero" }) => {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const { results, loading } = useSearch(query);
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setFocused(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      setFocused(false);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <form onSubmit={handleSubmit} className="relative">
        <svg
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          type="text"
          placeholder="Search movies, series, genres, countries…"
          aria-label="Search movies and series"
          className={`focus-ring w-full rounded-full border border-line bg-surface pl-11 pr-4 text-ink placeholder:text-muted transition focus:border-gold ${
            variant === "hero" ? "h-14 text-base" : "h-11 text-sm"
          }`}
        />
      </form>
      {focused && <SearchSuggestions results={results} loading={loading} query={query} onSelect={() => setFocused(false)} />}
    </div>
  );
};
