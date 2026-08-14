import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CategoryTabs } from "@/components/CategoryTabs";
import { FilterBar } from "@/components/FilterBar";
import { MediaGrid } from "@/components/MediaGrid";
import { Pagination } from "@/components/Pagination";
import { SortDropdown, SortValue } from "@/components/SortDropdown";
import { useMedia } from "@/hooks/useMedia";

interface BrowsePageProps {
  title: string;
  description: string;
  fixedType?: "movie" | "series";
}

export const BrowsePage = ({ title, description, fixedType }: BrowsePageProps) => {
  const [params, setParams] = useSearchParams();
  const [type, setType] = useState<"all" | "movie" | "series">(
    fixedType || (params.get("type") as "all" | "movie" | "series") || "all"
  );
  const [genre, setGenre] = useState(params.get("genre") || "");
  const [country, setCountry] = useState(params.get("country") || "");
  const [industry, setIndustry] = useState(params.get("industry") || "");
  const [sort, setSort] = useState<SortValue>("recent");
  const [page, setPage] = useState(1);

  const { items, pagination, loading } = useMedia({
    type: fixedType || type,
    genre: genre || undefined,
    country: country || undefined,
    industry: industry || undefined,
    sort,
    page,
    limit: 20,
  });

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 pb-16 pt-10 sm:px-6">
      <div>
        <h1 className="font-display text-3xl text-ink">{title}</h1>
        <p className="mt-1 text-sm text-muted">{description}</p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          {!fixedType && (
            <CategoryTabs
              value={type}
              onChange={(v) => {
                setType(v);
                setPage(1);
              }}
            />
          )}
          <FilterBar
            genre={genre}
            country={country}
            industry={industry}
            onGenreChange={(v) => { setGenre(v); setPage(1); }}
            onCountryChange={(v) => { setCountry(v); setPage(1); }}
            onIndustryChange={(v) => { setIndustry(v); setPage(1); }}
          />
        </div>
        <SortDropdown value={sort} onChange={setSort} />
      </div>

      <MediaGrid
        items={items}
        loading={loading}
        emptyTitle="No titles match these filters"
        emptyDescription="Try broadening your search or clearing a filter."
      />

      {pagination && <Pagination pagination={pagination} onPageChange={setPage} />}
    </div>
  );
};
