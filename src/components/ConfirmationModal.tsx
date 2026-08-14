import { ReactNode } from "react";

interface ConfirmationModalProps {
  open: boolean;
  title: string;
  description?: string;
  confirmLabel?: string;
  danger?: boolean;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  children?: ReactNode;
}

export const ConfirmationModal = ({
  open,
  title,
  description,
  confirmLabel = "Confirm",
  danger,
  loading,
  onConfirm,
  onCancel,
  children,
}: ConfirmationModalProps) => {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-title"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onCancel}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm animate-rise rounded-ticket border border-line bg-surface p-6 shadow-marquee"
      >
        <h3 id="confirm-title" className="font-display text-lg text-ink">
          {title}
        </h3>
        {description && <p className="mt-2 text-sm text-muted">{description}</p>}
        {children}
        <div className="mt-6 flex justify-end gap-2">
          <button
            onClick={onCancel}
            className="focus-ring rounded-full border border-line px-4 py-2 text-sm text-ink hover:bg-elevated"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className={`focus-ring rounded-full px-4 py-2 text-sm font-medium text-white transition disabled:opacity-60 ${
              danger ? "bg-crimson hover:bg-crimson/90" : "bg-gold text-void hover:bg-gold/90"
            }`}
          >
            {loading ? "Working…" : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
