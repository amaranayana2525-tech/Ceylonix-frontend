'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  PlaneLanding,
  Users,
  Briefcase,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useCurrency } from '@/context/CurrencyContext';
import { useToast } from '@/context/ToastContext';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SafeImage } from '@/components/ui/SafeImage';
import { IncludedExcludedList } from '@/components/public/IncludedExcludedList';
import { FAQAccordion } from '@/components/public/FAQAccordion';
import { TransferCard } from '@/components/public/TransferCard';
import { inputBaseClasses } from '@/components/ui/FormField';
import { cn, getWhatsAppUrl } from '@/lib/utils';
import { ApiError } from '@/services/apiClient';

export default function AirportTransferDetailPage({
  params,
}: {
  params: Promise<{ 'route-slug': string }>;
}) {
  const { 'route-slug': routeSlug } = use(params);
  const router = useRouter();
  const { transferRoutes, addBooking } = useAdminStore();
  const { formatPrice } = useCurrency();
  const { showToast } = useToast();

  const route = transferRoutes.find((r) => r.slug === routeSlug);

  const [selectedVehicleIdx, setSelectedVehicleIdx] = useState(0);
  const [tripType, setTripType] = useState<'one-way' | 'round-trip'>('one-way');
  const [arrivalDate, setArrivalDate] = useState('2026-02-15');
  const [arrivalTime, setArrivalTime] = useState('14:30');
  const [flightNumber, setFlightNumber] = useState('');
  const [hotelAddress, setHotelAddress] = useState('');
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!route) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl font-semibold text-tertiary">
          Transfer Route Not Found
        </h1>
        <p className="text-sm text-on-surface-variant">
          Explore all 9 fixed-fare Sri Lanka airport transfer corridors from BIA Katunayake.
        </p>
        <Link
          href="/airport-transfers"
          className="inline-flex rounded-lg bg-primary-container px-5 py-2.5 text-sm font-bold text-white"
        >
          View All Airport Transfers
        </Link>
      </div>
    );
  }

  const activeVehicle = route.vehicleRates[selectedVehicleIdx] || route.vehicleRates[0];
  const baseRate = activeVehicle?.priceUsd ?? 45;
  const computedUsd = tripType === 'round-trip' ? Math.round(baseRate * 2 * 0.92) : baseRate;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestEmail.trim() || guestPhone.trim().length < 5) {
      setError('Please enter your full name, email, and WhatsApp/phone number.');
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
        nationality: 'International Arrival',
        vipTier: 'Standard',
        serviceType: 'Airport Transfer',
        serviceTitle: `${route.title} (${tripType === 'round-trip' ? 'Round-Trip' : 'One-Way'})`,
        routeSummary: `${route.origin} → ${hotelAddress || route.destination}`,
        startDate: arrivalDate,
        endDate: arrivalDate,
        adults: 2,
        children: 0,
        luggageCount: 2,
        flightNumber: flightNumber || `${arrivalTime} SLT`,
        vehicleName: `${activeVehicle.category} (${activeVehicle.model})`,
        estimatedValueUsd: computedUsd,
        depositPaidUsd: 0,
        status: 'new',
        specialRequests: `Flight: ${flightNumber || 'TBD'} at ${arrivalTime}. Drop-off: ${hotelAddress || route.destination}.`,
      });

      showToast('Transfer Request Logged', `Reference ${created.reference} created.`, 'success');
      const q = new URLSearchParams({
        ref: created.reference,
        type: 'Airport Transfer',
        title: route.title,
      });
      router.push(`/booking/confirmation?${q.toString()}`);
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : 'Unable to submit transfer request. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const related = transferRoutes.filter((r) => r.slug !== route.slug && r.active).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10 space-y-12">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Airport Transfers', href: '/airport-transfers' },
          { label: route.title },
        ]}
      />

      {/* Hero Split */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
        <div className="lg:col-span-7 space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-fixed px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
            <PlaneLanding className="h-3.5 w-3.5" />
            Route: {route.highway}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-tertiary leading-tight">
            {route.origin.replace(' (BIA / CMB)', '')} (CMB) to {route.destination.split(' ')[0]} Private Transfer
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
            {route.description}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="rounded-xl card-surface p-3.5">
              <span className="text-[10px] font-bold uppercase text-outline">Distance</span>
              <p className="text-sm font-bold text-tertiary mt-0.5">{route.distanceKm} km</p>
            </div>
            <div className="rounded-xl card-surface p-3.5">
              <span className="text-[10px] font-bold uppercase text-outline">Travel Time</span>
              <p className="text-sm font-bold text-tertiary mt-0.5">{route.travelTime}</p>
            </div>
            <div className="rounded-xl card-surface p-3.5">
              <span className="text-[10px] font-bold uppercase text-outline">Service</span>
              <p className="text-sm font-bold text-tertiary mt-0.5">100% Private</p>
            </div>
            <div className="rounded-xl card-surface p-3.5">
              <span className="text-[10px] font-bold uppercase text-outline">Expressways</span>
              <p className="text-sm font-bold text-primary mt-0.5">100% Included</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl shadow-modal">
            <SafeImage
              src={route.heroImage}
              alt={route.title}
              fallbackTitle={route.title}
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="bg-tertiary p-4 text-white">
              <p className="text-[10px] font-bold uppercase tracking-wider text-champagne">
                Flight Monitoring Service
              </p>
              <p className="text-sm font-semibold">Complimentary 60-Min Arrival Delay Buffer</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content + Sticky Transfer Booking Form */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-10">
          {/* Vehicle Tier Selection */}
          <section className="space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                Select Vehicle Category
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-tertiary">
                Tailored Private Fleet for {route.title}
              </h2>
            </div>

            <div className="space-y-3.5">
              {route.vehicleRates.map((vr, idx) => {
                const selected = idx === selectedVehicleIdx;
                return (
                  <button
                    key={vr.vehicleId}
                    type="button"
                    onClick={() => setSelectedVehicleIdx(idx)}
                    className={cn(
                      'w-full flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl p-4 text-left transition-all',
                      selected
                        ? 'bg-white border-2 border-primary shadow-card-hover'
                        : 'card-surface hover:border-primary-container'
                    )}
                  >
                    <SafeImage
                      src={vr.image}
                      alt={vr.category}
                      fallbackTitle={vr.category}
                      className="h-24 w-full sm:w-36 shrink-0 rounded-xl object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-serif text-lg font-semibold text-tertiary">
                          {vr.category}
                        </h3>
                        <span className="text-xl font-bold text-primary tabular-nums">
                          {formatPrice(vr.priceUsd)}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-on-surface-variant">{vr.model}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-3 text-xs font-semibold text-tertiary">
                        <span className="inline-flex items-center gap-1">
                          <Users className="h-3.5 w-3.5 text-secondary" />
                          {vr.passengers}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Briefcase className="h-3.5 w-3.5 text-secondary" />
                          {vr.luggage}
                        </span>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {vr.features.map((f) => (
                          <span
                            key={f}
                            className="rounded-full bg-soft-grey px-2.5 py-0.5 text-[11px] font-medium text-on-surface-variant"
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Inclusions & Exclusions */}
          <IncludedExcludedList inclusions={route.inclusions} exclusions={route.exclusions} />

          {/* 4-Step Arrival Protocol */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-tertiary">
              Step-by-Step BIA Katunayake Pickup Process
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {[
                { num: '01', title: 'Flight Tracking', desc: 'We monitor CMB radar for early or delayed arrivals automatically.' },
                { num: '02', title: 'Luggage & Customs', desc: 'Take your time clearing immigration & baggage with a 60-min buffer.' },
                { num: '03', title: 'Lobby Meet & Greet', desc: 'Your uniformed chauffeur awaits at Arrivals holding your name placard.' },
                { num: '04', title: 'Express Departure', desc: 'Step into chilled AC comfort with water and head straight to your hotel.' },
              ].map((step) => (
                <div key={step.num} className="rounded-xl card-surface p-4">
                  <span className="inline-block rounded bg-primary-fixed px-2 py-0.5 text-xs font-bold text-primary">
                    {step.num}
                  </span>
                  <h3 className="mt-2 font-bold text-sm text-tertiary">{step.title}</h3>
                  <p className="mt-1 text-xs text-on-surface-variant leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* FAQs */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-tertiary">
              Transfer Questions &amp; Answers
            </h2>
            <FAQAccordion items={route.faqs} />
          </section>
        </div>

        {/* Sticky Reservation Form */}
        <aside className="lg:col-span-5">
          <div className="rounded-2xl bg-white p-6 shadow-modal border border-champagne/30 lg:sticky lg:top-24 space-y-4">
            <div className="flex items-center justify-between border-b border-outline-variant/40 pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-secondary">
                  Selected Vehicle
                </span>
                <h3 className="font-serif text-xl font-semibold text-tertiary">
                  {activeVehicle?.category}
                </h3>
                <p className="text-xs text-on-surface-variant">{activeVehicle?.model}</p>
              </div>
              <div className="text-right">
                <span className="text-2xl font-bold text-primary tabular-nums">
                  {formatPrice(computedUsd)}
                </span>
                <p className="text-[10px] text-outline">All-inclusive fixed fare</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 rounded-xl bg-soft-grey p-1">
              <button
                type="button"
                onClick={() => setTripType('one-way')}
                className={cn(
                  'rounded-lg py-2 text-xs font-bold transition-all',
                  tripType === 'one-way' ? 'bg-primary text-white shadow-sm' : 'text-tertiary'
                )}
              >
                One-Way Transfer
              </button>
              <button
                type="button"
                onClick={() => setTripType('round-trip')}
                className={cn(
                  'rounded-lg py-2 text-xs font-bold transition-all',
                  tripType === 'round-trip' ? 'bg-primary text-white shadow-sm' : 'text-tertiary'
                )}
              >
                Round-Trip (Save 8%)
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-outline mb-1">
                    Arrival Date
                  </label>
                  <input
                    type="date"
                    value={arrivalDate}
                    onChange={(e) => setArrivalDate(e.target.value)}
                    className={inputBaseClasses}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-outline mb-1">
                    Flight Landing Time
                  </label>
                  <input
                    type="time"
                    value={arrivalTime}
                    onChange={(e) => setArrivalTime(e.target.value)}
                    className={inputBaseClasses}
                  />
                </div>
              </div>

              <input
                type="text"
                value={flightNumber}
                onChange={(e) => setFlightNumber(e.target.value)}
                placeholder="Flight Number (e.g. EK 650 / UL 504)"
                className={inputBaseClasses}
              />

              <input
                type="text"
                value={hotelAddress}
                onChange={(e) => setHotelAddress(e.target.value)}
                placeholder={`Drop-off Hotel / Villa in ${route.destination.split(' ')[0]}`}
                className={inputBaseClasses}
              />

              <div className="border-t border-outline-variant/40 pt-3 space-y-2.5">
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Lead Passenger Full Name *"
                  className={inputBaseClasses}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="email"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder="Email Address *"
                    className={inputBaseClasses}
                  />
                  <input
                    type="tel"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder="WhatsApp / Mobile *"
                    className={inputBaseClasses}
                  />
                </div>
              </div>

              {error && <p className="text-xs font-semibold text-error">{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary-container px-5 py-3 text-sm font-bold text-white shadow-cta-blue hover:bg-tertiary transition-all disabled:opacity-60"
              >
                <span>{submitting ? 'Submitting...' : `Reserve ${activeVehicle?.category}`}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={getWhatsAppUrl(`Hello Ceylonix Drive, I'd like to book ${route.title} (${activeVehicle?.category}) on ${arrivalDate}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-secondary-fixed px-4 py-2.5 text-xs font-bold text-on-secondary-fixed"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Book via WhatsApp (+94 77 123 4567)</span>
              </a>
            </form>

            <div className="flex items-center gap-2 text-[11px] text-on-surface-variant pt-1">
              <CheckCircle2 className="h-4 w-4 text-[#1E7E34] shrink-0" />
              <span>Free cancellation up to 24 hours prior to arrival.</span>
            </div>
          </div>
        </aside>
      </div>

      {/* Related Routes */}
      <section className="space-y-5 pt-4 border-t border-outline-variant/40">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl font-semibold text-tertiary">
            Other Popular BIA Transfer Corridors
          </h2>
          <Link href="/airport-transfers" className="text-xs font-bold text-primary hover:underline">
            View All 9 Routes →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((r) => (
            <TransferCard key={r.id} route={r} />
          ))}
        </div>
      </section>
    </div>
  );
}
