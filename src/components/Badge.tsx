import { ReactNode } from "react";

export const Badge = ({
  children,
  variant = "default",
}: {
  children: ReactNode;
  variant?: "default" | "gold" | "crimson";
}) => {
  const styles =
    variant === "gold"
      ? "bg-gold text-void border-transparent"
      : variant === "crimson"
      ? "bg-crimson text-white border-transparent"
      : "bg-elevated text-muted border-line";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-mono uppercase tracking-wide ${styles}`}
    >
      {children}
    </span>
  );
};
