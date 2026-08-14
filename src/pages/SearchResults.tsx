import { useSearchParams } from "react-router-dom";
import { MediaGrid } from "@/components/MediaGrid";
import { useMedia } from "@/hooks/useMedia";

const SearchResults = () => {
  const [params] = useSearchParams();
  const q = params.get("q") || "";

  const { items, loading } = useMedia({ search: q, limit: 40 });

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 pb-16 pt-10 sm:px-6">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-gold">Search Results</p>
        <h1 className="mt-1 font-display text-2xl text-ink sm:text-3xl">
          {q ? `Results for "${q}"` : "Search eatMovies"}
        </h1>
      </div>
      <MediaGrid
        items={items}
        loading={loading}
        emptyTitle="We couldn't find any movies matching your search."
        emptyDescription="Try a different title, genre, or country."
      />
    </div>
  );
};

export default SearchResults;
