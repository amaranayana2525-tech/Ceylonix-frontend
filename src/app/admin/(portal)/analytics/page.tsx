'use client';

import React, { useState } from 'react';
import { Download, DollarSign, TrendingUp, Car, Compass } from 'lucide-react';
import { useCurrency } from '@/context/CurrencyContext';
import { useToast } from '@/context/ToastContext';
import { DashboardMetricCard } from '@/components/admin/DashboardMetricCard';
import { cn } from '@/lib/utils';

const REVENUE_SERIES = [
  { month: 'Aug', revenue: 94000, bookings: 96 },
  { month: 'Sep', revenue: 108000, bookings: 112 },
  { month: 'Oct', revenue: 124500, bookings: 138 },
  { month: 'Nov', revenue: 136200, bookings: 152 },
  { month: 'Dec', revenue: 168900, bookings: 194 },
  { month: 'Jan', revenue: 148650, bookings: 171 },
];

export default function AdminAnalyticsPage() {
  const { formatPrice } = useCurrency();
  const { showToast } = useToast();
  const [period, setPeriod] = useState<'30d' | '90d' | '12m'>('30d');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-tertiary">
            Reports &amp; Executive Analytics
          </h1>
          <p className="text-sm text-on-surface-variant">
            Revenue performance, conversion funnel, top-booked routes, and fleet utilization metrics.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="inline-flex rounded-lg bg-white p-1 card-surface text-xs font-bold">
            {(['30d', '90d', '12m'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPeriod(p)}
                className={cn(
                  'rounded-md px-3 py-1.5 uppercase',
                  period === p ? 'bg-primary text-white' : 'text-on-surface-variant'
                )}
              >
                {p}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() =>
              showToast('Analytics CSV Exported', `Exported ${period} executive summary.`, 'success')
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-bold text-white"
          >
            <Download className="h-4 w-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <DashboardMetricCard
          title="Gross Revenue"
          value={formatPrice(period === '12m' ? 1420000 : period === '90d' ? 453750 : 148650)}
          trend="+18.4%"
          subtitle="vs prior period"
          progressPercent={88}
          variant="navy"
          icon={<DollarSign className="h-4 w-4" />}
        />
        <DashboardMetricCard
          title="Quote Conversion"
          value="38.6%"
          trend="+4.2%"
          subtitle="38m avg response"
          progressPercent={74}
          icon={<TrendingUp className="h-4 w-4" />}
        />
        <DashboardMetricCard
          title="Fleet Utilization"
          value="84%"
          trend="43 / 51 units"
          subtitle="Peak season active"
          progressPercent={84}
          icon={<Car className="h-4 w-4" />}
        />
        <DashboardMetricCard
          title="Avg Booking Value"
          value={formatPrice(1280)}
          trend="+9.1%"
          subtitle="Multi-day weighted"
          progressPercent={79}
          icon={<Compass className="h-4 w-4" />}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl bg-white p-6 card-surface space-y-4">
          <h2 className="font-serif text-xl font-semibold text-tertiary">
            Monthly Revenue Trajectory
          </h2>
          <div className="grid grid-cols-6 gap-3 items-end h-56 pt-4">
            {REVENUE_SERIES.map((item) => {
              const pct = Math.round((item.revenue / 180000) * 100);
              return (
                <div key={item.month} className="flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-[10px] font-bold text-primary tabular-nums">
                    {formatPrice(item.revenue)}
                  </span>
                  <div className="w-full max-w-[44px] flex-1 flex items-end">
                    <div
                      className="w-full rounded-t-lg bg-gradient-to-t from-primary to-primary-container"
                      style={{ height: `${pct}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-outline">{item.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-white p-6 card-surface space-y-4">
          <h2 className="font-serif text-xl font-semibold text-tertiary">
            Top Performing Corridors &amp; Products
          </h2>
          <div className="space-y-3.5 text-xs">
            {[
              { name: 'BIA Colombo Airport VIP Transfer', bookings: 410, rev: 32800 },
              { name: 'Sigiriya & Dambulla Private Day Tour', bookings: 312, rev: 43680 },
              { name: '07 Days – Best of Sri Lanka Circuit', bookings: 245, rev: 58800 },
              { name: '05 Days – Cultural & Hill Country', bookings: 198, rev: 27720 },
              { name: 'Galle & Down South Express Excursion', bookings: 164, rev: 22960 },
            ].map((row, idx) => (
              <div key={row.name} className="rounded-xl bg-surface p-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-tertiary text-[10px] font-bold text-champagne">
                    0{idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="font-bold text-tertiary truncate">{row.name}</p>
                    <p className="text-outline">{row.bookings} bookings</p>
                  </div>
                </div>
                <span className="font-bold text-primary tabular-nums shrink-0">
                  {formatPrice(row.rev)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
