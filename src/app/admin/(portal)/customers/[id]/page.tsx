'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useCurrency } from '@/context/CurrencyContext';
import { useToast } from '@/context/ToastContext';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { inputBaseClasses } from '@/components/ui/FormField';

export default function AdminCustomerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { customers, bookings, quotations, saveCustomer } = useAdminStore();
  const { formatPrice } = useCurrency();
  const { showToast } = useToast();

  const customer = customers.find((c) => c.id === id);
  const [notes, setNotes] = useState(customer?.notes || '');

  if (!customer) {
    return (
      <div className="rounded-2xl bg-white p-10 card-surface text-center space-y-4">
        <h1 className="font-serif text-2xl font-semibold text-tertiary">Customer Not Found</h1>
        <Link
          href="/admin/customers"
          className="inline-flex rounded-lg bg-primary px-5 py-2.5 text-xs font-bold text-white"
        >
          Back to Customers
        </Link>
      </div>
    );
  }

  const customerBookings = bookings.filter(
    (b) => b.customerId === customer.id || b.customerEmail === customer.email
  );
  const customerQuotes = quotations.filter(
    (q) => q.customerId === customer.id || q.customerEmail === customer.email
  );

  return (
    <div className="space-y-6">
      <Link
        href="/admin/customers"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Customers</span>
      </Link>

      <div className="rounded-2xl bg-white p-6 card-surface flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-secondary-fixed px-3 py-0.5 text-[11px] font-bold text-on-secondary-fixed mb-2">
            {customer.vipTier}
          </span>
          <h1 className="font-serif text-3xl font-semibold text-tertiary">{customer.name}</h1>
          <p className="text-xs text-on-surface-variant">
            {customer.country} · {customer.email} · {customer.phone}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 rounded-xl bg-soft-grey p-4 text-center">
          <div>
            <span className="block text-[10px] font-bold uppercase text-outline">Total Trips</span>
            <p className="text-xl font-bold text-tertiary tabular-nums">
              {customer.totalBookings}
            </p>
          </div>
          <div>
            <span className="block text-[10px] font-bold uppercase text-outline">
              Lifetime Spend
            </span>
            <p className="text-xl font-bold text-primary tabular-nums">
              {formatPrice(customer.lifetimeSpendUsd)}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-2xl bg-white p-6 card-surface space-y-4">
            <h2 className="font-serif text-xl font-semibold text-tertiary">
              Booking History ({customerBookings.length})
            </h2>
            {customerBookings.length === 0 ? (
              <p className="text-xs text-outline">No bookings linked yet.</p>
            ) : (
              <div className="space-y-3">
                {customerBookings.map((b) => (
                  <Link
                    key={b.id}
                    href={`/admin/bookings/${b.id}`}
                    className="flex items-center justify-between rounded-xl bg-surface p-4 hover:bg-surface-container-low"
                  >
                    <div>
                      <p className="text-xs font-bold text-primary">{b.reference}</p>
                      <p className="text-sm font-semibold text-tertiary">{b.serviceTitle}</p>
                      <p className="text-[11px] text-outline">{b.startDate}</p>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="text-sm font-bold text-tertiary tabular-nums">
                        {formatPrice(b.estimatedValueUsd)}
                      </p>
                      <StatusBadge status={b.status} />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-white p-6 card-surface space-y-4">
            <h2 className="font-serif text-xl font-semibold text-tertiary">
              Quotations ({customerQuotes.length})
            </h2>
            {customerQuotes.length === 0 ? (
              <p className="text-xs text-outline">No quotations issued yet.</p>
            ) : (
              <div className="space-y-3">
                {customerQuotes.map((q) => (
                  <Link
                    key={q.id}
                    href={`/admin/quotations/${q.id}`}
                    className="flex items-center justify-between rounded-xl bg-surface p-4 hover:bg-surface-container-low"
                  >
                    <div>
                      <p className="text-xs font-bold text-primary">{q.quoteNumber}</p>
                      <p className="text-sm font-semibold text-tertiary">{q.tourTitle}</p>
                    </div>
                    <StatusBadge status={q.status} />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-4 rounded-2xl bg-white p-6 card-surface space-y-4 h-fit">
          <h3 className="font-serif text-lg font-semibold text-tertiary">
            VIP Preferences &amp; Notes
          </h3>
          <textarea
            rows={5}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className={inputBaseClasses}
          />
          <button
            type="button"
            onClick={() => {
              saveCustomer({ ...customer, notes });
              showToast('Guest Notes Saved', customer.name, 'success');
            }}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-white"
          >
            <Save className="h-4 w-4" />
            <span>Save Guest Notes</span>
          </button>
        </div>
      </div>
    </div>
  );
}
