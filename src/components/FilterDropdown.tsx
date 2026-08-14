import { useEffect, useRef, useState } from "react";

interface FilterDropdownProps {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}

export const FilterDropdown = ({ label, options, value, onChange }: FilterDropdownProps) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const filtered = options.filter((o) => o.toLowerCase().includes(query.toLowerCase()));

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`focus-ring flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm transition ${
          value ? "border-gold text-gold bg-gold-soft" : "border-line text-muted hover:text-ink"
        }`}
      >
        {value || label}
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div className="absolute left-0 top-full z-30 mt-2 w-56 rounded-ticket border border-line bg-surface p-2 shadow-marquee animate-rise">
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${label.toLowerCase()}…`}
            className="focus-ring mb-2 w-full rounded-lg border border-line bg-elevated px-3 py-1.5 text-sm text-ink placeholder:text-muted"
          />
          <div className="max-h-56 overflow-y-auto">
            {value && (
              <button
                onClick={() => {
                  onChange("");
                  setOpen(false);
                }}
                className="focus-ring block w-full rounded-lg px-2 py-1.5 text-left text-sm text-crimson hover:bg-elevated"
              >
                Clear filter
              </button>
            )}
            {filtered.map((opt) => (
              <button
                key={opt}
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                  setQuery("");
                }}
                className={`focus-ring block w-full rounded-lg px-2 py-1.5 text-left text-sm hover:bg-elevated ${
                  value === opt ? "text-gold" : "text-ink"
                }`}
              >
                {opt}
              </button>
            ))}
            {filtered.length === 0 && <p className="px-2 py-1.5 text-sm text-muted">No matches</p>}
          </div>
        </div>
      )}
    </div>
  );
};
