import React from 'react';
import { Inbox } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-outline-variant bg-white px-6 py-12 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-container text-primary mb-3">
        <Inbox className="h-6 w-6" />
      </div>
      <h4 className="font-serif text-lg font-semibold text-tertiary">{title}</h4>
      <p className="mt-1 max-w-md text-sm text-on-surface-variant">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
