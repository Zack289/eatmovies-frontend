import { useEffect, useState, useCallback } from "react";
import { mediaService } from "@/services/mediaService";
import { getErrorMessage } from "@/services/api";
import { Media, MediaFilters, Pagination } from "@/types";

export const useMedia = (filters: MediaFilters) => {
  const [items, setItems] = useState<Media[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const filterKey = JSON.stringify(filters);

  const fetchMedia = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await mediaService.list(filters);
      setItems(res.data.data);
      setPagination(res.data.pagination || null);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterKey]);

  useEffect(() => {
    fetchMedia();
  }, [fetchMedia]);

  return { items, pagination, loading, error, refetch: fetchMedia };
};
