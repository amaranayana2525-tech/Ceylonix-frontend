'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, Users, Minus, Plus, ShieldCheck, MessageCircle, ArrowRight } from 'lucide-react';
import { useCurrency } from '@/context/CurrencyContext';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useToast } from '@/context/ToastContext';
import { getWhatsAppUrl } from '@/lib/utils';
import { inputBaseClasses } from '@/components/ui/FormField';
import { ApiError } from '@/services/apiClient';

interface TourBookingPanelProps {
  serviceType: 'Day Tour' | 'Multi-Day Package';
  title: string;
  slug: string;
  basePriceUsd: number;
  vehicleOptions?: { label: string; category: string; priceUsd: number }[];
  pickupOptions?: string[];
  durationLabel: string;
}

export function TourBookingPanel({
  serviceType,
  title,
  slug,
  basePriceUsd,
  vehicleOptions,
  pickupOptions = ['Colombo City Hotel', 'Bandaranaike Intl Airport (BIA)', 'Negombo Resort', 'Bentota / Galle'],
  durationLabel,
}: TourBookingPanelProps) {
  const router = useRouter();
  const { formatPrice } = useCurrency();
  const { addBooking } = useAdminStore();
  const { showToast } = useToast();

  const [date, setDate] = useState('2026-02-15');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [pickup, setPickup] = useState(pickupOptions[0]);
  const [selectedVehicleIdx, setSelectedVehicleIdx] = useState(0);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const options = vehicleOptions && vehicleOptions.length > 0
    ? vehicleOptions
    : [
        { label: 'Executive Sedan (1–2 Pax)', category: 'Toyota Premio / Axio', priceUsd: basePriceUsd },
        { label: 'Luxury SUV (1–4 Pax)', category: 'Toyota Prado 4x4', priceUsd: Math.round(basePriceUsd * 1.45) },
        { label: 'Premium Van (4–8 Pax)', category: 'Toyota KDH Van', priceUsd: Math.round(basePriceUsd * 1.25) },
      ];

  const activeVehicle = options[selectedVehicleIdx] || options[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestEmail.trim() || guestPhone.trim().length < 5) {
      setError('Please enter your name, email, and WhatsApp/phone number.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const created = await addBooking({
        customerId: '',
        customerName: guestName.trim(),
        customerEmail: guestEmail.trim(),
        customerPhone: guestPhone.trim(),
        nationality: 'International Guest',
        vipTier: 'Standard',
        serviceType,
        serviceTitle: title,
        routeSummary: `${pickup} → ${title}`,
        startDate: date,
        endDate: date,
        adults,
        children,
        luggageCount: adults,
        vehicleName: activeVehicle.category,
        estimatedValueUsd: activeVehicle.priceUsd,
        depositPaidUsd: 0,
        status: 'new',
        specialRequests: notes || `Pickup from ${pickup}. Duration: ${durationLabel}.`,
      });

      showToast('Quote Request Submitted', `Reference ${created.reference} created.`, 'success');
      const params = new URLSearchParams({
        ref: created.reference,
        type: serviceType,
        title,
        slug,
      });
      router.push(`/booking/confirmation?${params.toString()}`);
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : 'Unable to submit quote request. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <aside className="rounded-2xl bg-white p-6 shadow-modal border border-champagne/30 lg:sticky lg:top-24">
      <div className="flex items-center justify-between border-b border-outline-variant/40 pb-4">
        <div>
          <span className="inline-block rounded-full bg-secondary-fixed px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-on-secondary-fixed">
            Private Chauffeur Rate
          </span>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="text-xs text-on-surface-variant">From</span>
            <span className="text-3xl font-bold text-primary tabular-nums">
              {formatPrice(activeVehicle.priceUsd)}
            </span>
          </div>
          <p className="text-[11px] text-on-surface-variant">
            Total vehicle rate · Free 24h cancellation
          </p>
        </div>
        <div className="text-right">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-outline">
            Duration
          </span>
          <span className="text-xs font-bold text-tertiary">{durationLabel}</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-on-surface-variant mb-1">
            Preferred Date
          </label>
          <div className="relative">
            <Calendar className="h-4 w-4 text-primary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={`${inputBaseClasses} pl-9`}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-on-surface-variant mb-1">
              Adults
            </label>
            <div className="flex items-center justify-between rounded-lg border border-outline-variant px-2 py-1.5 bg-white">
              <button
                type="button"
                onClick={() => setAdults((a) => Math.max(1, a - 1))}
                aria-label="Decrease adults"
                className="rounded p-1 hover:bg-surface-container-low"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="text-sm font-bold tabular-nums">{adults}</span>
              <button
                type="button"
                onClick={() => setAdults((a) => Math.min(14, a + 1))}
                aria-label="Increase adults"
                className="rounded p-1 hover:bg-surface-container-low"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-on-surface-variant mb-1">
              Children
            </label>
            <div className="flex items-center justify-between rounded-lg border border-outline-variant px-2 py-1.5 bg-white">
              <button
                type="button"
                onClick={() => setChildren((c) => Math.max(0, c - 1))}
                aria-label="Decrease children"
                className="rounded p-1 hover:bg-surface-container-low"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="text-sm font-bold tabular-nums">{children}</span>
              <button
                type="button"
                onClick={() => setChildren((c) => Math.min(10, c + 1))}
                aria-label="Increase children"
                className="rounded p-1 hover:bg-surface-container-low"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-on-surface-variant mb-1">
            Pickup Hub
          </label>
          <select
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            className={inputBaseClasses}
          >
            {pickupOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-on-surface-variant mb-1">
            Vehicle Category
          </label>
          <div className="relative">
            <Users className="h-4 w-4 text-primary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={selectedVehicleIdx}
              onChange={(e) => setSelectedVehicleIdx(Number(e.target.value))}
              className={`${inputBaseClasses} pl-9`}
            >
              {options.map((opt, idx) => (
                <option key={opt.label} value={idx}>
                  {opt.label} — {formatPrice(opt.priceUsd)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-2.5 pt-1 border-t border-outline-variant/40">
          <input
            type="text"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="Full Name *"
            className={inputBaseClasses}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              type="email"
              value={guestEmail}
              onChange={(e) => setGuestEmail(e.target.value)}
              placeholder="Email *"
              className={inputBaseClasses}
            />
            <input
              type="tel"
              value={guestPhone}
              onChange={(e) => setGuestPhone(e.target.value)}
              placeholder="WhatsApp / Phone *"
              className={inputBaseClasses}
            />
          </div>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Special requests, flight number, or hotel name (optional)"
            className={inputBaseClasses}
          />
        </div>

        {error && <p className="text-xs font-semibold text-error">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary-container px-5 py-3 text-sm font-bold text-white shadow-cta-blue hover:bg-tertiary transition-all disabled:opacity-60"
        >
          <span>{submitting ? 'Submitting...' : 'Request Instant Quote'}</span>
          <ArrowRight className="h-4 w-4" />
        </button>

        <a
          href={getWhatsAppUrl(`Hello Ceylonix Drive, I'd like a quote for ${title} on ${date} for ${adults} adults.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-secondary-fixed px-5 py-2.5 text-xs font-bold text-on-secondary-fixed hover:bg-secondary-container transition-colors"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Chat Instantly on WhatsApp</span>
        </a>
      </form>

      <div className="mt-4 space-y-1.5 border-t border-outline-variant/40 pt-3 text-[11px] text-on-surface-variant">
        <p className="flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-secondary shrink-0" />
          Zero hidden highway tolls or fuel surcharges
        </p>
        <p className="flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-secondary shrink-0" />
          Inquiry logged directly with Colombo dispatch
        </p>
      </div>
    </aside>
  );
}
