import { useEffect, useState } from "react";
import { mediaService } from "@/services/mediaService";
import { Media } from "@/types";
import { useDebounce } from "./useDebounce";

export const useSearch = (query: string) => {
  const debounced = useDebounce(query, 300);
  const [results, setResults] = useState<Media[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const trimmed = debounced.trim();
    if (!trimmed) {
      setResults([]);
      return;
    }
    let cancelled = false;
    setLoading(true);
    mediaService
      .searchSuggestions(trimmed)
      .then((res) => {
        if (!cancelled) setResults(res.data.data);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [debounced]);

  return { results, loading, isDebouncing: query !== debounced };
};
