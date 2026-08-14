export const CardSkeleton = () => (
  <div className="w-[160px] sm:w-[180px] shrink-0">
    <div className="skeleton aspect-[2/3] rounded-ticket" />
    <div className="skeleton mt-2 h-3 w-3/4 rounded" />
  </div>
);

export const ShelfSkeleton = ({ count = 6 }: { count?: number }) => (
  <div className="shelf">
    {Array.from({ length: count }).map((_, i) => (
      <CardSkeleton key={i} />
    ))}
  </div>
);

export const GridSkeleton = ({ count = 12 }: { count?: number }) => (
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i}>
        <div className="skeleton aspect-[2/3] rounded-ticket" />
        <div className="skeleton mt-2 h-3 w-3/4 rounded" />
      </div>
    ))}
  </div>
);
