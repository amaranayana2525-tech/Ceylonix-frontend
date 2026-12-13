'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  CheckCircle2,
  Copy,
  Printer,
  MessageCircle,
  Home,
  Info,
} from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useCurrency } from '@/context/CurrencyContext';
import { useToast } from '@/context/ToastContext';
import { getWhatsAppUrl } from '@/lib/utils';

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const { bookings, customRequests } = useAdminStore();
  const { formatPrice } = useCurrency();
  const { showToast } = useToast();

  const refId = searchParams.get('ref') || '';
  const typeParam = searchParams.get('type') || 'Private Journey';
  const titleParam = searchParams.get('title') || 'Ceylonix Drive Experience';

  const matchedBooking = bookings.find((b) => b.id === refId);
  const matchedCustom = customRequests.find((r) => r.id === refId);

  const displayRef = matchedBooking?.reference || matchedCustom?.reference || (refId ? `#${refId}` : '#CD-2026-DEMO');
  const displayTitle = matchedBooking?.serviceTitle || titleParam;
  const displayName = matchedBooking?.customerName || matchedCustom?.customerName || 'Valued Guest';
  const displayDates =
    matchedBooking?.startDate ||
    (matchedCustom ? `${matchedCustom.arrivalDate} – ${matchedCustom.departureDate}` : 'Upcoming Travel Window');

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-10 space-y-8">
      <div className="rounded-3xl bg-white p-8 sm:p-10 card-surface border-t-4 border-t-secondary text-center space-y-4">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EBF7EE] text-[#1E7E34]">
          <CheckCircle2 className="h-9 w-9" />
        </div>

        <span className="inline-block rounded-full bg-secondary-fixed px-3 py-1 text-xs font-bold uppercase tracking-wider text-on-secondary-fixed">
          {typeParam} Request Logged
        </span>

        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-tertiary">
          Thank You, {displayName}!
        </h1>
        <p className="mx-auto max-w-xl text-sm sm:text-base text-on-surface-variant leading-relaxed">
          Your request for <strong className="text-tertiary">{displayTitle}</strong> has been received by our Colombo dispatch desk.
        </p>

        <div className="mx-auto max-w-md rounded-2xl bg-soft-grey p-4 border border-outline-variant/60 flex items-center justify-between gap-3">
          <div className="text-left">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-outline">
              Reference Number
            </span>
            <span className="text-lg font-bold text-primary tabular-nums">{displayRef}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(displayRef);
              showToast('Reference Copied', `${displayRef} copied to clipboard.`, 'info');
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-outline-variant px-3 py-2 text-xs font-bold text-tertiary hover:bg-surface-container-low"
          >
            <Copy className="h-3.5 w-3.5" />
            <span>Copy</span>
          </button>
        </div>

        <div className="mx-auto max-w-xl rounded-xl bg-primary-fixed/35 border border-primary/20 p-3.5 text-left flex items-start gap-2.5 text-xs text-primary">
          <Info className="h-4 w-4 shrink-0 mt-0.5" />
          <span>
            <strong>Frontend Demo Notice:</strong> This submission is stored in your current browser session (and visible inside the Admin Dashboard) for demonstration. Real booking confirmation requires connecting the backend service.
          </span>
        </div>
      </div>

      {/* Summary Details */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl card-surface p-6 space-y-3">
          <h2 className="font-serif text-xl font-semibold text-tertiary">
            Submitted Summary
          </h2>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between gap-2">
              <dt className="text-outline">Service:</dt>
              <dd className="font-semibold text-tertiary text-right">{displayTitle}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-outline">Dates:</dt>
              <dd className="font-semibold text-tertiary text-right">{displayDates}</dd>
            </div>
            {matchedBooking && (
              <>
                <div className="flex justify-between gap-2">
                  <dt className="text-outline">Vehicle:</dt>
                  <dd className="font-semibold text-tertiary text-right">
                    {matchedBooking.vehicleName}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-outline">Estimated Rate:</dt>
                  <dd className="font-bold text-primary tabular-nums">
                    {formatPrice(matchedBooking.estimatedValueUsd)}
                  </dd>
                </div>
              </>
            )}
            {matchedCustom && (
              <div className="flex justify-between gap-2">
                <dt className="text-outline">Destinations:</dt>
                <dd className="font-semibold text-tertiary text-right">
                  {matchedCustom.destinations.join(' → ')}
                </dd>
              </div>
            )}
          </dl>
        </div>

        <div className="rounded-2xl card-surface p-6 space-y-3">
          <h2 className="font-serif text-xl font-semibold text-tertiary">
            What Happens Next
          </h2>
          <ol className="space-y-2.5 text-xs text-on-surface-variant">
            <li>
              <strong className="text-tertiary">1. Itinerary &amp; Fleet Check:</strong> Our shift lead verifies vehicle availability and chauffeur roster.
            </li>
            <li>
              <strong className="text-tertiary">2. Official Quotation:</strong> You receive a detailed proposal via email and WhatsApp within 3 hours.
            </li>
            <li>
              <strong className="text-tertiary">3. Chauffeur Assignment:</strong> Your driver’s photo, SLTDA badge, and direct contact are shared prior to pickup.
            </li>
          </ol>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 no-print">
        <a
          href={getWhatsAppUrl(`Hello Ceylonix Drive, following up on my request ${displayRef} for ${displayTitle}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-secondary px-5 py-3 text-xs font-bold text-white"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Priority WhatsApp Dispatch</span>
        </a>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-lg border border-outline-variant bg-white px-5 py-3 text-xs font-bold text-tertiary"
        >
          <Printer className="h-4 w-4" />
          <span>Print Summary</span>
        </button>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-xs font-bold text-white"
        >
          <Home className="h-4 w-4" />
          <span>Return to Homepage</span>
        </Link>
      </div>
    </div>
  );
}

export default function BookingConfirmationPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm text-outline">Loading confirmation...</div>}>
      <ConfirmationContent />
    </Suspense>
  );
}
