import { Pagination as PaginationType } from "@/types";

interface PaginationProps {
  pagination: PaginationType;
  onPageChange: (page: number) => void;
}

export const Pagination = ({ pagination, onPageChange }: PaginationProps) => {
  const { page, pages } = pagination;
  if (pages <= 1) return null;

  const nums = Array.from({ length: pages }, (_, i) => i + 1).filter(
    (n) => n === 1 || n === pages || Math.abs(n - page) <= 1
  );

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-1.5 pt-4">
      <button
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="focus-ring rounded-full border border-line px-3 py-1.5 text-sm text-ink disabled:opacity-40"
      >
        Prev
      </button>
      {nums.map((n, i) => (
        <span key={n} className="flex items-center">
          {i > 0 && nums[i - 1] !== n - 1 && <span className="px-1 text-muted">…</span>}
          <button
            onClick={() => onPageChange(n)}
            aria-current={n === page ? "page" : undefined}
            className={`focus-ring h-8 w-8 rounded-full text-sm transition ${
              n === page ? "bg-gold text-void" : "text-muted hover:text-ink"
            }`}
          >
            {n}
          </button>
        </span>
      ))}
      <button
        disabled={page >= pages}
        onClick={() => onPageChange(page + 1)}
        className="focus-ring rounded-full border border-line px-3 py-1.5 text-sm text-ink disabled:opacity-40"
      >
        Next
      </button>
    </nav>
  );
};
