'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Car,
  PlaneLanding,
  CloudSun,
  Headphones,
  Compass,
  Clock,
  CheckCircle2,
  FileText,
  Luggage,
  DollarSign,
  PlusCircle,
  Download,
  ArrowRight,
  MapPin,
} from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useCurrency } from '@/context/CurrencyContext';
import { useToast } from '@/context/ToastContext';
import { DashboardMetricCard } from '@/components/admin/DashboardMetricCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { formatAdminRoleLabel } from '@/services/apiClient';
import { cn } from '@/lib/utils';

type RangeKey = 'today' | '7d' | 'month' | 'ytd';

const RANGE_STATS: Record<
  RangeKey,
  { inquiries: string; pending: string; confirmed: string; quotes: string; tours7d: string; revenueUsd: number }
> = {
  today: { inquiries: '1,428', pending: '42', confirmed: '386', quotes: '19', tours7d: '64', revenueUsd: 148650 },
  '7d': { inquiries: '312', pending: '14', confirmed: '96', quotes: '8', tours7d: '64', revenueUsd: 42300 },
  month: { inquiries: '1,428', pending: '42', confirmed: '386', quotes: '19', tours7d: '184', revenueUsd: 148650 },
  ytd: { inquiries: '4,910', pending: '42', confirmed: '1,290', quotes: '24', tours7d: '642', revenueUsd: 512400 },
};

const MONTHLY_VOLUME = [
  { month: 'Aug 25', packages: 48, transfers: 62 },
  { month: 'Sep 25', packages: 54, transfers: 68 },
  { month: 'Oct 25', packages: 66, transfers: 75 },
  { month: 'Nov 25', packages: 79, transfers: 88 },
  { month: 'Dec 25', packages: 98, transfers: 112 },
  { month: 'Jan 26', packages: 92, transfers: 104 },
];

export default function AdminDashboardPage() {
  const {
    adminUser,
    analyticsOverview,
    bookings,
    customRequests,
    quotations,
    dayTours,
    tourPackages,
    reviews,
  } = useAdminStore();
  const { formatPrice } = useCurrency();
  const { showToast } = useToast();

  const [range, setRange] = useState<RangeKey>('today');
  const [streamFilter, setStreamFilter] = useState('all');

  const stats = RANGE_STATS[range];
  const kpis = analyticsOverview?.kpis;
  const totalInquiriesDisplay = kpis ? String(kpis.totalBookings) : stats.inquiries;
  const newInquiriesDisplay = kpis ? String(kpis.newInquiries) : stats.pending;
  const confirmedDisplay = kpis ? String(kpis.confirmedBookings) : stats.confirmed;
  const customToursDisplay = kpis ? String(kpis.totalCustomTours) : stats.tours7d;
  const revenueUsdDisplay = kpis
    ? Math.round(kpis.acceptedQuotationsTotalMinor / 100)
    : stats.revenueUsd;
  const pendingReviewCount = reviews.filter((r) => r.status === 'pending').length;
  const publishedToursCount =
    dayTours.filter((t) => t.published).length + tourPackages.filter((p) => p.published).length;
  const filteredBookings = bookings
    .filter((b) => streamFilter === 'all' || b.serviceType === streamFilter)
    .slice(0, 5);

  const exportCsvBrief = () => {
    const rows = [
      ['Reference', 'Guest', 'Service', 'StartDate', 'Vehicle', 'ValueUSD', 'Status'],
      ...bookings.map((b) => [
        b.reference,
        b.customerName,
        b.serviceTitle,
        b.startDate,
        b.vehicleName,
        String(b.estimatedValueUsd),
        b.status,
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ceylonix-dispatch-brief.csv';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Dispatch Brief Exported', 'Downloaded ceylonix-dispatch-brief.csv.', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Executive Welcome & Command Bar */}
      <section className="rounded-2xl bg-white p-6 sm:p-8 card-surface space-y-6 relative overflow-hidden">
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary-fixed px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-on-secondary-fixed">
                <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                Owner Dashboard
              </span>
              <span className="text-xs font-medium text-outline">
                Ceylonix Drive – Sri Lanka Tours
              </span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-primary">
              Welcome back, <span className="italic text-secondary">{adminUser?.name || 'Owner'}</span>
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-on-surface-variant">
              {adminUser ? formatAdminRoleLabel(adminUser.role) : 'Owner'} · Manage your bookings, tours, reviews, and live website content.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex rounded-lg bg-surface-container-low p-1 text-xs font-semibold">
              {[
                { id: 'today', label: 'Today (15 Jan)' },
                { id: '7d', label: '7 Days' },
                { id: 'month', label: 'This Month' },
                { id: 'ytd', label: 'YTD' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setRange(t.id as RangeKey)}
                  className={cn(
                    'rounded-md px-3 py-1.5 transition-all',
                    range === t.id
                      ? 'bg-white text-primary font-bold shadow-sm'
                      : 'text-on-surface-variant hover:text-tertiary'
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={exportCsvBrief}
              className="inline-flex items-center gap-1.5 rounded-lg bg-surface-container px-3.5 py-2 text-xs font-bold text-tertiary hover:bg-surface-container-high"
            >
              <Download className="h-4 w-4" />
              <span>Export Brief</span>
            </button>

            <Link
              href="/admin/quotations/create"
              className="inline-flex items-center gap-1.5 rounded-lg bg-secondary px-4 py-2 text-xs font-bold text-white hover:bg-secondary-dark"
            >
              <PlusCircle className="h-4 w-4" />
              <span>+ Create Quotation</span>
            </Link>

            <Link
              href="/admin/tour-packages/create"
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-bold text-white hover:bg-tertiary"
            >
              <Luggage className="h-4 w-4" />
              <span>New Package</span>
            </Link>
          </div>
        </div>

        {/* Live Quick Summary Bar */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Link href="/admin/bookings" className="flex items-center gap-3 rounded-xl bg-surface-container-low p-3.5 hover:bg-surface-container transition-colors">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Car className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-[10px] font-bold uppercase text-outline">
                Bookings Queue
              </span>
              <span className="text-sm font-bold text-tertiary">{bookings.length} Total Bookings</span>
              <p className="text-[11px] text-primary">Click to manage inquiries</p>
            </div>
          </Link>

          <Link href="/admin/custom-requests" className="flex items-center gap-3 rounded-xl bg-surface-container-low p-3.5 hover:bg-surface-container transition-colors">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary-fixed text-secondary-dark">
              <PlaneLanding className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-[10px] font-bold uppercase text-outline">
                Custom Itineraries
              </span>
              <span className="text-sm font-bold text-tertiary">{customRequests.length} Requests</span>
              <p className="text-[11px] text-on-surface-variant">Tailor-made guest plans</p>
            </div>
          </Link>

          <Link href="/admin/reviews" className="flex items-center gap-3 rounded-xl bg-surface-container-low p-3.5 hover:bg-surface-container transition-colors">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-container-high text-tertiary">
              <CloudSun className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-[10px] font-bold uppercase text-outline">
                Guest Reviews
              </span>
              <span className="text-sm font-bold text-tertiary">
                {pendingReviewCount} Pending Approval
              </span>
              <p className="text-[11px] text-secondary font-medium">
                Approve &amp; reply to guests
              </p>
            </div>
          </Link>

          <Link href="/admin/content" className="flex items-center justify-between rounded-xl bg-primary-fixed/40 p-3.5 hover:bg-primary-fixed/60 transition-colors">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-container text-white">
                <Headphones className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-[10px] font-bold uppercase text-primary">
                  Website Editor
                </span>
                <span className="text-sm font-bold text-tertiary">{publishedToursCount} Live Tours</span>
                <p className="text-[11px] text-on-surface-variant">Edit text, photos &amp; FAQs</p>
              </div>
            </div>
            <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
          </Link>
        </div>
      </section>

      {/* 6 KPI Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <DashboardMetricCard
          title="Total Inquiries"
          value={totalInquiriesDisplay}
          trend={kpis ? 'Live DB' : '+14.2%'}
          subtitle={kpis ? `${kpis.monthlyBookings} this month` : '18 new today'}
          progressPercent={78}
          icon={<Compass className="h-4 w-4" />}
        />
        <DashboardMetricCard
          title="Pending Review"
          value={newInquiriesDisplay}
          trend="SLA < 2h"
          subtitle="Allocations req."
          progressPercent={48}
          icon={<Clock className="h-4 w-4" />}
        />
        <DashboardMetricCard
          title="Confirmed Tours"
          value={confirmedDisplay}
          trend={kpis ? `${kpis.totalCustomers} guests` : '+9.8%'}
          subtitle="Active bookings"
          progressPercent={92}
          icon={<CheckCircle2 className="h-4 w-4" />}
        />
        <DashboardMetricCard
          title="Draft Quotes"
          value={String(quotations.length)}
          trend="Quotes"
          subtitle={kpis ? `${kpis.acceptedQuotationsCount} accepted` : '4 VIP flagged'}
          progressPercent={55}
          icon={<FileText className="h-4 w-4" />}
        />
        <DashboardMetricCard
          title="Custom Requests"
          value={customToursDisplay}
          trend="Bespoke"
          subtitle={kpis ? `${kpis.pendingReviews} reviews pending` : '22 Circuit · 14 VIP'}
          progressPercent={84}
          icon={<Luggage className="h-4 w-4" />}
        />
        <DashboardMetricCard
          title="Accepted Quotes"
          value={formatPrice(revenueUsdDisplay)}
          trend={kpis ? 'Live Totals' : '+18.4% YoY'}
          subtitle="Verified API"
          progressPercent={88}
          variant="navy"
          icon={<DollarSign className="h-4 w-4" />}
        />
      </section>

      {/* Volume Chart & Currency Breakdown */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl bg-white p-6 card-surface space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-outline">
                Volume Performance
              </span>
              <h2 className="font-serif text-xl font-semibold text-tertiary">
                Monthly Booking &amp; Route Demands (Aug – Jan)
              </h2>
            </div>
            <div className="flex items-center gap-4 text-xs font-semibold">
              <span className="flex items-center gap-1.5 text-tertiary">
                <span className="h-2.5 w-2.5 rounded-sm bg-primary" />
                Multi-Day Packages
              </span>
              <span className="flex items-center gap-1.5 text-tertiary">
                <span className="h-2.5 w-2.5 rounded-sm bg-secondary-container" />
                Airport Transfers
              </span>
            </div>
          </div>

          <div className="grid grid-cols-6 gap-3 items-end h-52 pt-4">
            {MONTHLY_VOLUME.map((m) => (
              <div key={m.month} className="flex flex-col items-center gap-2 h-full justify-end">
                <div className="flex items-end gap-1.5 w-full justify-center h-40">
                  <div
                    className="w-4 sm:w-5 rounded-t bg-primary transition-all"
                    style={{ height: `${m.packages}%` }}
                    title={`Packages: ${m.packages}`}
                  />
                  <div
                    className="w-4 sm:w-5 rounded-t bg-secondary-container transition-all"
                    style={{ height: `${Math.min(100, m.transfers * 0.85)}%` }}
                    title={`Transfers: ${m.transfers}`}
                  />
                </div>
                <span className="text-[11px] font-semibold text-outline">{m.month}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-white p-6 card-surface space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-outline">
                Treasury &amp; Inflows
              </span>
              <h2 className="font-serif text-xl font-semibold text-tertiary">
                Currency Portfolio MTD
              </h2>
            </div>
            <span className="rounded-full bg-[#EBF7EE] px-2.5 py-0.5 text-[10px] font-bold text-[#1E7E34]">
              Verified Gateway
            </span>
          </div>

          <div className="space-y-4">
            {[
              { label: 'USD ($) — Americas & Global Direct', value: '$96,620 (65%)', pct: 65, color: 'bg-primary' },
              { label: 'EUR (€) — France, Germany & Italy', value: '€26,750 (18%)', pct: 18, color: 'bg-secondary' },
              { label: 'GBP (£) — UK Direct Luxury', value: '£14,860 (10%)', pct: 10, color: 'bg-tertiary' },
              { label: 'AUD / LKR — Australia & Local Concierge', value: '$10,420 (7%)', pct: 7, color: 'bg-champagne' },
            ].map((row) => (
              <div key={row.label} className="space-y-1.5 text-xs">
                <div className="flex justify-between font-semibold text-tertiary">
                  <span>{row.label}</span>
                  <span className="tabular-nums">{row.value}</span>
                </div>
                <div className="h-2 w-full rounded-full bg-surface-container-low overflow-hidden">
                  <div className={`h-full rounded-full ${row.color}`} style={{ width: `${row.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Bookings Stream & Upcoming VIP Dispatch Roster */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-8 rounded-2xl bg-white p-6 card-surface space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-outline">
                Active Stream
              </span>
              <h2 className="font-serif text-xl font-semibold text-tertiary">
                Recent Booking Requests &amp; Lead Inquiries
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5 text-xs">
              {['all', 'Airport Transfer', 'Multi-Day Package', 'Day Tour'].map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setStreamFilter(f)}
                  className={cn(
                    'rounded-lg px-2.5 py-1 font-semibold transition-colors',
                    streamFilter === f
                      ? 'bg-primary text-white'
                      : 'bg-surface-container-low text-on-surface-variant hover:text-tertiary'
                  )}
                >
                  {f === 'all' ? 'All' : f}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant/50 text-[10px] font-bold uppercase tracking-wider text-outline">
                  <th className="py-2.5 pr-3">Ref &amp; Guest</th>
                  <th className="py-2.5 px-3">Service &amp; Vehicle</th>
                  <th className="py-2.5 px-3">Schedule</th>
                  <th className="py-2.5 px-3">Est. Value</th>
                  <th className="py-2.5 pl-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-soft-grey text-xs">
                {filteredBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-surface-container-low/50">
                    <td className="py-3 pr-3">
                      <Link href={`/admin/bookings/${b.id}`} className="font-bold text-primary hover:underline">
                        {b.reference}
                      </Link>
                      <p className="font-semibold text-tertiary">{b.customerName}</p>
                    </td>
                    <td className="py-3 px-3">
                      <p className="font-semibold text-tertiary line-clamp-1">{b.serviceTitle}</p>
                      <p className="text-outline">{b.vehicleName}</p>
                    </td>
                    <td className="py-3 px-3 text-on-surface-variant tabular-nums">
                      {b.startDate}
                    </td>
                    <td className="py-3 px-3 font-bold text-tertiary tabular-nums">
                      {formatPrice(b.estimatedValueUsd)}
                    </td>
                    <td className="py-3 pl-3 text-right">
                      <StatusBadge status={b.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end pt-1">
            <Link
              href="/admin/bookings"
              className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
            >
              <span>Open Full Bookings Console</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Pending Custom Requests & Quick Actions */}
        <div className="xl:col-span-4 space-y-6">
          <div className="rounded-2xl bg-white p-6 card-surface space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-error">
                  Priority SLA Pipeline
                </span>
                <h2 className="font-serif text-lg font-semibold text-tertiary">
                  Custom Requests Awaiting Quotes
                </h2>
              </div>
              <Link href="/admin/custom-requests" className="text-xs font-bold text-primary hover:underline">
                View All
              </Link>
            </div>

            <div className="space-y-3">
              {customRequests.slice(0, 3).map((req) => (
                <div key={req.id} className="rounded-xl bg-soft-grey p-3.5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-tertiary">
                      {req.customerName} ({req.country})
                    </span>
                    <StatusBadge status={req.status} />
                  </div>
                  <p className="text-[11px] text-on-surface-variant flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-secondary shrink-0" />
                    {req.destinations.join(' → ')}
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[10px] text-outline">{req.arrivalDate}</span>
                    <Link
                      href={`/admin/quotations/create?fromRequest=${req.id}`}
                      className="rounded-md bg-secondary px-2.5 py-1 text-[11px] font-bold text-white hover:bg-secondary-dark"
                    >
                      + Generate Quote
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
