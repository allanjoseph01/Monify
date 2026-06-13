import { LucideIcon } from 'lucide-react';
import { ReactNode } from 'react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
}

export default function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center rounded-xl border border-dashed border-border bg-surface/50 p-8 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-surface-muted text-text-muted">
        <Icon className="h-8 w-8" />
      </div>
      <h3 className="mb-2 text-lg font-bold text-text-primary">{title}</h3>
      {description && <p className="mb-6 max-w-xs text-sm text-text-secondary">{description}</p>}
      {action && <div>{action}</div>}
    </div>
  );
}
