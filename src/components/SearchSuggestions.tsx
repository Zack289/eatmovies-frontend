import { Link } from "react-router-dom";
import { Media } from "@/types";
import { mediaYearLabel } from "@/utils/media";
import { Badge } from "./Badge";

interface SearchSuggestionsProps {
  results: Media[];
  loading: boolean;
  query: string;
  onSelect: () => void;
}

export const SearchSuggestions = ({ results, loading, query, onSelect }: SearchSuggestionsProps) => {
  if (!query.trim()) return null;

  return (
    <div className="absolute left-0 right-0 top-full z-40 mt-2 max-h-[70vh] overflow-y-auto rounded-ticket border border-line bg-surface shadow-marquee animate-rise">
      {loading && (
        <div className="p-4 text-sm text-muted">Searching…</div>
      )}
      {!loading && results.length === 0 && (
        <div className="p-4 text-sm text-muted">
          We couldn't find any movies or series matching "{query}".
        </div>
      )}
      {!loading &&
        results.map((r) => (
          <Link
            key={r._id}
            to={`/media/${r._id}`}
            onClick={onSelect}
            className="focus-ring flex items-center gap-3 border-b border-line/60 p-3 last:border-b-0 hover:bg-elevated"
          >
            <img src={r.poster} alt="" className="h-14 w-10 shrink-0 rounded object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-ink">{r.title}</p>
              <p className="font-mono text-xs text-muted">{mediaYearLabel(r)}</p>
            </div>
            <Badge variant={r.type === "movie" ? "default" : "gold"}>
              {r.type === "movie" ? "Movie" : "Series"}
            </Badge>
          </Link>
        ))}
      {!loading && results.length > 0 && (
        <Link
          to={`/search?q=${encodeURIComponent(query)}`}
          onClick={onSelect}
          className="focus-ring block p-3 text-center text-sm font-medium text-gold hover:underline"
        >
          See all results for "{query}"
        </Link>
      )}
    </div>
  );
};
