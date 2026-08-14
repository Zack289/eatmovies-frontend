import { GENRES, COUNTRIES, INDUSTRIES } from "@/constants/classification";
import { FilterDropdown } from "./FilterDropdown";

interface FilterBarProps {
  genre: string;
  country: string;
  industry: string;
  onGenreChange: (v: string) => void;
  onCountryChange: (v: string) => void;
  onIndustryChange: (v: string) => void;
}

export const FilterBar = ({
  genre,
  country,
  industry,
  onGenreChange,
  onCountryChange,
  onIndustryChange,
}: FilterBarProps) => {
  const hasActive = Boolean(genre || country || industry);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <FilterDropdown label="Genre" options={GENRES} value={genre} onChange={onGenreChange} />
      <FilterDropdown label="Country" options={COUNTRIES} value={country} onChange={onCountryChange} />
      <FilterDropdown label="Industry" options={INDUSTRIES} value={industry} onChange={onIndustryChange} />
      {hasActive && (
        <button
          onClick={() => {
            onGenreChange("");
            onCountryChange("");
            onIndustryChange("");
          }}
          className="focus-ring text-sm text-muted underline decoration-dotted hover:text-crimson"
        >
          Clear all
        </button>
      )}
    </div>
  );
};
