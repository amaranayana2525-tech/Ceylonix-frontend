import React from 'react';
import { cn } from '@/lib/utils';

interface DashboardMetricCardProps {
  title: string;
  value: string;
  subtitle?: string;
  trend?: string;
  progressPercent?: number;
  icon: React.ReactNode;
  variant?: 'default' | 'navy';
}

export function DashboardMetricCard({
  title,
  value,
  subtitle,
  trend,
  progressPercent = 72,
  icon,
  variant = 'default',
}: DashboardMetricCardProps) {
  const isNavy = variant === 'navy';

  return (
    <div
      className={cn(
        'rounded-2xl p-4 sm:p-5 flex flex-col justify-between transition-all',
        isNavy
          ? 'bg-tertiary text-white shadow-card'
          : 'bg-white card-surface hover:shadow-card-hover'
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={cn(
            'text-[10px] font-bold uppercase tracking-wider',
            isNavy ? 'text-champagne' : 'text-outline'
          )}
        >
          {title}
        </span>
        <span
          className={cn(
            'flex h-8 w-8 items-center justify-center rounded-lg',
            isNavy ? 'bg-white/10 text-champagne' : 'bg-primary-fixed/50 text-primary'
          )}
        >
          {icon}
        </span>
      </div>

      <div className="mt-3">
        <p
          className={cn(
            'text-2xl font-bold tabular-nums tracking-tight',
            isNavy ? 'text-white' : 'text-tertiary'
          )}
        >
          {value}
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px]">
          {trend && (
            <span
              className={cn(
                'font-bold',
                isNavy ? 'text-secondary-container' : 'text-primary'
              )}
            >
              {trend}
            </span>
          )}
          {subtitle && (
            <span className={isNavy ? 'text-primary-fixed' : 'text-outline'}>
              {subtitle}
            </span>
          )}
        </div>
      </div>

      <div
        className={cn(
          'mt-3 h-1.5 w-full rounded-full overflow-hidden',
          isNavy ? 'bg-white/15' : 'bg-surface-container-high'
        )}
      >
        <div
          className={cn(
            'h-full rounded-full',
            isNavy ? 'bg-secondary-container' : 'bg-primary-container'
          )}
          style={{ width: `${Math.min(100, Math.max(8, progressPercent))}%` }}
        />
      </div>
    </div>
  );
}
