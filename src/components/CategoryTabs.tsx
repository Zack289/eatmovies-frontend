interface CategoryTabsProps {
  value: "all" | "movie" | "series";
  onChange: (v: "all" | "movie" | "series") => void;
}

const TABS: { value: "all" | "movie" | "series"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "movie", label: "Movies" },
  { value: "series", label: "TV Series" },
];

export const CategoryTabs = ({ value, onChange }: CategoryTabsProps) => (
  <div role="tablist" aria-label="Media type" className="inline-flex rounded-full border border-line bg-surface p-1">
    {TABS.map((tab) => (
      <button
        key={tab.value}
        role="tab"
        aria-selected={value === tab.value}
        onClick={() => onChange(tab.value)}
        className={`focus-ring rounded-full px-4 py-1.5 text-sm font-medium transition ${
          value === tab.value ? "bg-gold text-void" : "text-muted hover:text-ink"
        }`}
      >
        {tab.label}
      </button>
    ))}
  </div>
);
