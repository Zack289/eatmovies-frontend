import { useInteraction } from "@/hooks/useInteraction";

interface InteractionButtonsProps {
  mediaId: string;
  size?: "sm" | "md";
  layout?: "row" | "stack";
}

const IconHeart = ({ filled }: { filled: boolean }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
    <path d="M12 21s-6.7-4.35-9.3-8.1C1 10.1 1.7 6.6 4.7 5.3c2.2-1 4.6-.2 6 1.6.6.8.9 1.2 1.3 1.9.4-.7.7-1.1 1.3-1.9 1.4-1.8 3.8-2.6 6-1.6 3 1.3 3.7 4.8 2 7.6C18.7 16.65 12 21 12 21z" />
  </svg>
);
const IconCheck = ({ filled }: { filled: boolean }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="9" fill={filled ? "currentColor" : "none"} />
    <path d="M8 12.5l2.5 2.5L16 9.5" stroke={filled ? "var(--color-void)" : "currentColor"} />
  </svg>
);
const IconPlus = ({ filled }: { filled: boolean }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    {filled ? (
      <path d="M20 6L9 17l-5-5" />
    ) : (
      <>
        <path d="M12 5v14M5 12h14" />
      </>
    )}
  </svg>
);

export const InteractionButtons = ({ mediaId, size = "md", layout = "row" }: InteractionButtonsProps) => {
  const { state, toggle, pending } = useInteraction(mediaId);

  const btnBase =
    size === "sm"
      ? "h-8 w-8 rounded-full"
      : "h-10 w-10 rounded-full";

  const item = (
    kind: "favorite" | "watched" | "wishlist",
    label: string,
    icon: (filled: boolean) => JSX.Element
  ) => (
    <button
      key={kind}
      type="button"
      aria-label={state[kind] ? `Remove from ${label}` : `Add to ${label}`}
      title={label}
      disabled={pending === kind}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(kind);
      }}
      className={`focus-ring flex items-center justify-center border transition disabled:opacity-60 ${btnBase} ${
        state[kind]
          ? "border-gold bg-gold text-void"
          : "border-line bg-elevated/80 text-ink hover:border-gold hover:text-gold"
      }`}
    >
      {icon(state[kind])}
    </button>
  );

  return (
    <div className={layout === "row" ? "flex items-center gap-2" : "flex flex-col gap-2"}>
      {item("favorite", "Favorites", (f) => <IconHeart filled={f} />)}
      {item("watched", "Watched", (f) => <IconCheck filled={f} />)}
      {item("wishlist", "Wishlist", (f) => <IconPlus filled={f} />)}
    </div>
  );
};
