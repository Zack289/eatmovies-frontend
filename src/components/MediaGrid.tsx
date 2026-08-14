import { Media } from "@/types";
import { MediaCard } from "./MediaCard";
import { EmptyState } from "./EmptyState";
import { GridSkeleton, ShelfSkeleton } from "./LoadingSkeleton";
import { useInView } from "@/hooks/useInView";

export const MediaGrid = ({
  items,
  loading,
  emptyTitle = "Nothing here yet",
  emptyDescription,
}: {
  items: Media[];
  loading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
}) => {
  if (loading) return <GridSkeleton />;
  if (!items.length) return <EmptyState title={emptyTitle} description={emptyDescription} icon="🎬" />;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {items.map((m) => (
        <MediaCard key={m._id} media={m} width="grid" />
      ))}
    </div>
  );
};

export const MediaShelf = ({
  title,
  items,
  loading,
}: {
  title: string;
  items: Media[];
  loading?: boolean;
}) => {
  const { ref, inView } = useInView<HTMLDivElement>(0.1);

  if (!loading && !items.length) return null;

  return (
    <section
      ref={ref}
      className="space-y-3 transition-all duration-700 ease-out"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(24px)",
      }}
    >
      <h2 className="font-display text-xl sm:text-2xl text-ink">{title}</h2>
      {loading ? <ShelfSkeleton /> : (
        <div className="shelf">
          {items.map((m) => (
            <MediaCard key={m._id} media={m} width="shelf" />
          ))}
        </div>
      )}
    </section>
  );
};
