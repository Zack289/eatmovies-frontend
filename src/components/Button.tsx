import { ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  loading?: boolean;
}

const VARIANT_CLASSES: Record<Variant, string> = {
  primary: "bg-gold text-void hover:bg-gold/90 shadow-[0_0_0_0_rgba(232,169,59,0.5)] hover:shadow-[0_0_20px_2px_rgba(232,169,59,0.35)]",
  secondary: "border border-line text-ink hover:border-gold hover:text-gold bg-transparent",
  ghost: "text-ink hover:text-gold bg-transparent",
  danger: "border border-crimson/40 text-crimson hover:bg-crimson/10 bg-transparent",
};

/**
 * Shared button with a consistent press/hover micro-interaction: a subtle
 * scale-down on press and (for primary) a soft gold glow on hover.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", loading, className = "", children, disabled, ...rest }, ref) => (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={`focus-ring inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold
        transition-all duration-200 ease-out active:scale-[0.96] disabled:opacity-60 disabled:active:scale-100
        ${VARIANT_CLASSES[variant]} ${className}`}
      {...rest}
    >
      {loading && (
        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {children}
    </button>
  )
);

Button.displayName = "Button";
