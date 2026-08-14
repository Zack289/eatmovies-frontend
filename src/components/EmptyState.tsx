import { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
}

export const EmptyState = ({ title, description, icon, action }: EmptyStateProps) => (
  <div className="flex flex-col items-center justify-center text-center gap-3 py-16 px-4 rounded-ticket border border-line bg-surface/60">
    {icon && <div className="text-4xl opacity-70">{icon}</div>}
    <h3 className="font-display text-lg text-ink">{title}</h3>
    {description && <p className="text-sm text-muted max-w-sm">{description}</p>}
    {action && <div className="mt-2">{action}</div>}
  </div>
);
