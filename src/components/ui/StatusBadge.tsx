import React from 'react';
import { cn } from '@/lib/utils';

type StatusTone =
  | 'confirmed'
  | 'completed'
  | 'approved'
  | 'accepted'
  | 'available'
  | 'on-duty'
  | 'active'
  | 'in-progress'
  | 'quote-sent'
  | 'sent'
  | 'quoted'
  | 'reserved'
  | 'converted'
  | 'pending'
  | 'pending-review'
  | 'new'
  | 'planning'
  | 'draft'
  | 'maintenance'
  | 'cancelled'
  | 'expired'
  | 'flagged'
  | 'off-duty'
  | 'archived'
  | 'en-route'
  | string;

const LABELS: Record<string, string> = {
  'pending-review': 'Pending Review',
  'quote-sent': 'Quote Sent',
  'in-progress': 'In Progress',
  'en-route': 'En Route',
  'on-duty': 'On Duty',
  'off-duty': 'Off Duty',
};

export function StatusBadge({
  status,
  className,
}: {
  status: StatusTone;
  className?: string;
}) {
  const normalized = status.toLowerCase();
  const label =
    LABELS[normalized] ||
    normalized
      .split('-')
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join(' ');

  let toneClasses = 'bg-[#FEF6E7] text-[#C78F38] border-[#C78F38]/20';

  if (
    ['confirmed', 'completed', 'approved', 'accepted', 'available', 'on-duty', 'active', 'converted'].includes(
      normalized
    )
  ) {
    toneClasses = 'bg-[#EBF7EE] text-[#1E7E34] border-[#1E7E34]/20';
  } else if (['in-progress', 'quote-sent', 'sent', 'quoted', 'reserved', 'en-route', 'planning'].includes(normalized)) {
    toneClasses = 'bg-[#EBF2FC] text-[#0A45AB] border-[#0A45AB]/20';
  } else if (['cancelled', 'expired', 'flagged', 'maintenance', 'off-duty'].includes(normalized)) {
    toneClasses = 'bg-[#FDEBEB] text-[#D93025] border-[#D93025]/20';
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold tracking-wide whitespace-nowrap',
        toneClasses,
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
      {label}
    </span>
  );
}
