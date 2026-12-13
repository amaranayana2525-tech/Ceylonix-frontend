'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Plus, Download, Eye, FileText } from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useCurrency } from '@/context/CurrencyContext';
import { useToast } from '@/context/ToastContext';
import { DataTable, type ColumnDef } from '@/components/admin/DataTable';
import { SearchFilter } from '@/components/admin/SearchFilter';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Modal } from '@/components/ui/Modal';
import { FormField, inputBaseClasses } from '@/components/ui/FormField';
import type { Booking, BookingStatus } from '@/types';
import { cn } from '@/lib/utils';
import { ApiError } from '@/services/apiClient';

const TABS: { id: string; label: string }[] = [
  { id: 'all', label: 'All Bookings' },
  { id: 'new', label: 'New & Reviewing' },
  { id: 'quote-sent', label: 'Quotation Sent' },
  { id: 'confirmed', label: 'Confirmed & Paid' },
  { id: 'completed', label: 'Completed' },
  { id: 'cancelled', label: 'Cancelled' },
];

export default function AdminBookingsPage() {
  const router = useRouter();
  const { bookings, vehicles, addBooking, updateBookingStatus } = useAdminStore();
  const { formatPrice } = useCurrency();
  const { showToast } = useToast();

  const [tab, setTab] = useState('all');
  const [search, setSearch] = useState('');
  const [serviceFilter, setServiceFilter] = useState('all');
  const [createOpen, setCreateOpen] = useState(false);

  // Quick New Booking Form
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [serviceType, setServiceType] = useState<Booking['serviceType']>('Multi-Day Package');
  const [serviceTitle, setServiceTitle] = useState('07 Days – Best of Sri Lanka');
  const [startDate, setStartDate] = useState('2026-02-15');
  const [estimatedUsd, setEstimatedUsd] = useState(720);

  const filtered = bookings.filter((b) => {
    const matchesTab =
      tab === 'all' ||
      (tab === 'new' ? b.status === 'new' || b.status === 'pending-review' : b.status === tab);
    const matchesService = serviceFilter === 'all' || b.serviceType === serviceFilter;
    const matchesSearch =
      !search.trim() ||
      b.reference.toLowerCase().includes(search.toLowerCase()) ||
      b.customerName.toLowerCase().includes(search.toLowerCase()) ||
      b.serviceTitle.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesService && matchesSearch;
  });

  const handleCreateBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestEmail.trim()) {
      showToast('Missing Fields', 'Guest name and email are required.', 'warning');
      return;
    }
    try {
      const created = await addBooking({
        customerId: '',
        customerName: guestName.trim(),
        customerEmail: guestEmail.trim(),
        customerPhone: guestPhone.trim() || '+94 77 000 0000',
        nationality: 'International',
        vipTier: 'Standard',
        serviceType,
        serviceTitle,
        routeSummary: 'Colombo → Curated Circuit',
        startDate,
        endDate: startDate,
        adults: 2,
        children: 0,
        luggageCount: 2,
        vehicleId: vehicles[0]?.id,
        vehicleName: vehicles[0]?.name || 'Toyota Prado VIP',
        estimatedValueUsd: estimatedUsd,
        depositPaidUsd: 0,
        status: 'new',
        specialRequests: 'Created manually via Operations Bookings Console.',
      });
      setCreateOpen(false);
      setGuestName('');
      setGuestEmail('');
      showToast('Booking Created', `${created.reference} added to console.`, 'success');
    } catch (err) {
      showToast(
        'Failed to Create Booking',
        err instanceof ApiError ? err.message : 'Unable to save booking.',
        'error'
      );
    }
  };

  const columns: ColumnDef<Booking>[] = [
    {
      key: 'reference',
      header: 'Reference & Date',
      sortable: true,
      sortValue: (r) => r.reference,
      render: (r) => (
        <div>
          <Link
            href={`/admin/bookings/${r.id}`}
            className="font-bold text-primary hover:underline tabular-nums"
          >
            {r.reference}
          </Link>
          <p className="text-[11px] text-outline">{r.createdAt}</p>
        </div>
      ),
    },
    {
      key: 'customer',
      header: 'Customer / VIP',
      sortable: true,
      sortValue: (r) => r.customerName,
      render: (r) => (
        <div>
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-tertiary">{r.customerName}</span>
            {r.vipTier !== 'Standard' && (
              <span className="rounded bg-secondary-fixed px-1.5 py-0.5 text-[9px] font-bold uppercase text-on-secondary-fixed">
                {r.vipTier}
              </span>
            )}
          </div>
          <p className="text-[11px] text-outline">{r.customerPhone}</p>
        </div>
      ),
    },
    {
      key: 'service',
      header: 'Service & Vehicle',
      render: (r) => (
        <div>
          <p className="font-semibold text-tertiary line-clamp-1">{r.serviceTitle}</p>
          <p className="text-[11px] text-on-surface-variant">{r.vehicleName}</p>
        </div>
      ),
    },
    {
      key: 'schedule',
      header: 'Travel Date',
      sortable: true,
      sortValue: (r) => r.startDate,
      render: (r) => (
        <div className="tabular-nums">
          <p className="font-semibold text-tertiary">{r.startDate}</p>
          <p className="text-[11px] text-outline">{r.flightNumber || `${r.adults} Adults`}</p>
        </div>
      ),
    },
    {
      key: 'value',
      header: 'Est. Value',
      sortable: true,
      sortValue: (r) => r.estimatedValueUsd,
      render: (r) => (
        <span className="font-bold text-primary tabular-nums">
          {formatPrice(r.estimatedValueUsd)}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      sortValue: (r) => r.status,
      render: (r) => (
        <select
          value={r.status}
          onClick={(e) => e.stopPropagation()}
          onChange={async (e) => {
            const next = e.target.value as BookingStatus;
            try {
              await updateBookingStatus(r.id, next);
              showToast('Status Updated', `${r.reference} → ${next}`, 'info');
            } catch (err) {
              showToast(
                'Status Update Failed',
                err instanceof ApiError ? err.message : 'Transition not allowed.',
                'error'
              );
            }
          }}
          className="rounded-lg border border-outline-variant/70 bg-surface px-2 py-1 text-xs font-bold text-tertiary"
        >
          <option value="new">New</option>
          <option value="pending-review">Pending Review</option>
          <option value="quote-sent">Quote Sent</option>
          <option value="confirmed">Confirmed</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (r) => (
        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          <Link
            href={`/admin/bookings/${r.id}`}
            title="View Booking Details"
            className="rounded-lg border border-outline-variant/70 p-1.5 text-primary hover:bg-primary-fixed/40"
          >
            <Eye className="h-4 w-4" />
          </Link>
          <Link
            href={`/admin/quotations/create?fromBooking=${r.id}`}
            title="Create Quotation"
            className="rounded-lg border border-outline-variant/70 p-1.5 text-secondary hover:bg-secondary-fixed/50"
          >
            <FileText className="h-4 w-4" />
          </Link>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-serif text-3xl font-semibold text-tertiary">
              Bookings Console
            </h1>
            <StatusBadge status="active" />
          </div>
          <p className="text-sm text-on-surface-variant">
            Manage reservations, live airport flight dispatches, and chauffeur allocations.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              showToast('CSV Export Ready', `Prepared ${filtered.length} booking rows.`, 'info');
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-outline-variant bg-white px-4 py-2 text-xs font-bold text-tertiary"
          >
            <Download className="h-4 w-4" />
            <span>Export Bookings</span>
          </button>
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-white hover:bg-tertiary shadow-cta-blue"
          >
            <Plus className="h-4 w-4" />
            <span>New Booking Request</span>
          </button>
        </div>
      </div>

      {/* Status Tabs */}
      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              'rounded-full px-4 py-2 text-xs font-bold transition-colors',
              tab === t.id
                ? 'bg-primary text-white shadow-sm'
                : 'bg-white border border-outline-variant/60 text-on-surface-variant hover:text-tertiary'
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <SearchFilter
        search={search}
        onSearchChange={setSearch}
        placeholder="Search reference (#CD-2026-XXXX), guest name, or tour..."
        filters={[
          {
            label: 'Service Type',
            value: serviceFilter,
            onChange: setServiceFilter,
            options: [
              { label: 'All Services', value: 'all' },
              { label: 'Multi-Day Package', value: 'Multi-Day Package' },
              { label: 'Day Tour', value: 'Day Tour' },
              { label: 'Airport Transfer', value: 'Airport Transfer' },
              { label: 'Custom Tour', value: 'Custom Tour' },
            ],
          },
        ]}
        onReset={() => {
          setSearch('');
          setServiceFilter('all');
          setTab('all');
        }}
      />

      <DataTable
        data={filtered}
        columns={columns}
        keyField={(r) => r.id}
        onRowClick={(r) => router.push(`/admin/bookings/${r.id}`)}
      />

      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Log New Booking Request"
        subtitle="Creates a booking record in the Operations Console"
      >
        <form onSubmit={handleCreateBooking} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormField label="Guest Name" required>
              <input
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="Email Address" required>
              <input
                type="email"
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
                className={inputBaseClasses}
              />
            </FormField>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormField label="Phone / WhatsApp">
              <input
                type="tel"
                value={guestPhone}
                onChange={(e) => setGuestPhone(e.target.value)}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="Service Type">
              <select
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value as Booking['serviceType'])}
                className={inputBaseClasses}
              >
                <option value="Multi-Day Package">Multi-Day Package</option>
                <option value="Day Tour">Day Tour</option>
                <option value="Airport Transfer">Airport Transfer</option>
                <option value="Custom Tour">Custom Tour</option>
              </select>
            </FormField>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <FormField label="Tour / Route Title" className="sm:col-span-2">
              <input
                type="text"
                value={serviceTitle}
                onChange={(e) => setServiceTitle(e.target.value)}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="Est. Value (USD)">
              <input
                type="number"
                value={estimatedUsd}
                onChange={(e) => setEstimatedUsd(Number(e.target.value) || 0)}
                className={inputBaseClasses}
              />
            </FormField>
          </div>
          <FormField label="Travel Start Date">
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className={inputBaseClasses}
            />
          </FormField>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setCreateOpen(false)}
              className="rounded-lg border border-outline-variant px-4 py-2 text-xs font-bold text-tertiary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-primary px-5 py-2 text-xs font-bold text-white"
            >
              Save Booking
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
