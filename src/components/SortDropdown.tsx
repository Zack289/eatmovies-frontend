import { useEffect, useRef, useState } from "react";

export type SortValue = "recent" | "trending" | "az";

const OPTIONS: { value: SortValue; label: string }[] = [
  { value: "recent", label: "Recently Added" },
  { value: "trending", label: "Trending" },
  { value: "az", label: "A–Z" },
];

interface SortDropdownProps {
  value: SortValue;
  onChange: (v: SortValue) => void;
}

/**
 * Same pill-trigger + popover visual language as FilterDropdown, so the
 * sort control doesn't look like a stray native <select> next to the
 * genre/country/industry filter pills.
 */
export const SortDropdown = ({ value, onChange }: SortDropdownProps) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const current = OPTIONS.find((o) => o.value === value) ?? OPTIONS[0];

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="focus-ring flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm text-ink transition hover:border-gold"
      >
        <span className="text-muted">Sort:</span>
        {current.label}
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute right-0 top-full z-30 mt-2 w-44 rounded-ticket border border-line bg-surface p-2 shadow-marquee animate-rise"
        >
          {OPTIONS.map((opt) => (
            <button
              key={opt.value}
              role="option"
              aria-selected={value === opt.value}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              className={`focus-ring block w-full rounded-lg px-2 py-1.5 text-left text-sm hover:bg-elevated ${
                value === opt.value ? "text-gold" : "text-ink"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
