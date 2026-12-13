'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowRight, ShieldCheck, Car, Calendar } from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useCurrency } from '@/context/CurrencyContext';
import { useToast } from '@/context/ToastContext';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { FormField, inputBaseClasses } from '@/components/ui/FormField';
import { ApiError } from '@/services/apiClient';

function BookingFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { dayTours, tourPackages, transferRoutes, vehicles, addBooking } = useAdminStore();
  const { formatPrice } = useCurrency();
  const { showToast } = useToast();

  const initialType =
    (searchParams.get('type') as
      | 'Multi-Day Package'
      | 'Day Tour'
      | 'Airport Transfer'
      | 'Custom Tour') || 'Multi-Day Package';

  const [serviceType, setServiceType] = useState<
    'Multi-Day Package' | 'Day Tour' | 'Airport Transfer' | 'Custom Tour'
  >(initialType);
  const [selectedServiceTitle, setSelectedServiceTitle] = useState(
    tourPackages[1]?.title || '07 Days – Best of Sri Lanka'
  );
  const [startDate, setStartDate] = useState('2026-02-18');
  const [endDate, setEndDate] = useState('2026-02-24');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [luggageCount, setLuggageCount] = useState(2);
  const [pickupLocation, setPickupLocation] = useState('Bandaranaike Intl Airport (BIA / CMB)');
  const [flightNumber, setFlightNumber] = useState('');
  const [vehicleId, setVehicleId] = useState(vehicles[0]?.id || '');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [nationality, setNationality] = useState('United Kingdom');
  const [specialRequests, setSpecialRequests] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const serviceOptions =
    serviceType === 'Day Tour'
      ? dayTours.map((t) => ({ title: t.title, priceUsd: t.priceUsd }))
      : serviceType === 'Airport Transfer'
        ? transferRoutes.map((r) => ({
            title: r.title,
            priceUsd: r.vehicleRates[0]?.priceUsd ?? 45,
          }))
        : serviceType === 'Multi-Day Package'
          ? tourPackages.map((p) => ({ title: p.title, priceUsd: p.startingPriceUsd }))
          : [{ title: 'Custom Tailor-Made Sri Lanka Tour', priceUsd: 650 }];

  const matchedService =
    serviceOptions.find((o) => o.title === selectedServiceTitle) || serviceOptions[0];
  const selectedVehicle = vehicles.find((v) => v.id === vehicleId) || vehicles[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerEmail.trim() || customerPhone.trim().length < 5) {
      setError('Please complete your full name, email address, and WhatsApp/phone number.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const created = await addBooking({
        customerId: '',
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim(),
        customerPhone: customerPhone.trim(),
        nationality: nationality.trim() || 'International',
        vipTier: 'Standard',
        serviceType,
        serviceTitle: matchedService.title,
        routeSummary: `${pickupLocation} → ${matchedService.title}`,
        startDate,
        endDate: serviceType === 'Multi-Day Package' || serviceType === 'Custom Tour' ? endDate : startDate,
        adults,
        children,
        luggageCount,
        flightNumber: flightNumber || undefined,
        vehicleId: selectedVehicle?.id,
        vehicleName: selectedVehicle?.name || 'Executive Sedan',
        estimatedValueUsd: matchedService.priceUsd,
        depositPaidUsd: 0,
        status: 'new',
        specialRequests,
      });

      showToast('Booking Request Submitted', `Reference ${created.reference} logged.`, 'success');
      const q = new URLSearchParams({
        ref: created.reference,
        type: serviceType,
        title: matchedService.title,
      });
      router.push(`/booking/confirmation?${q.toString()}`);
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : 'Unable to submit booking request. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10 space-y-8">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Booking Request' }]} />

      <div className="max-w-3xl space-y-2">
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">
          Instant Reservation &amp; Quotation Request
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-tertiary">
          Reserve Your Private Sri Lanka Journey
        </h1>
        <p className="text-sm sm:text-base text-on-surface-variant">
          Complete your travel details below. Zero upfront payment is charged—our Colombo dispatch team confirms availability and sends your official quotation.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-2xl card-surface p-6 sm:p-8 space-y-5">
            <h2 className="font-serif text-xl font-semibold text-tertiary">
              1. Service &amp; Schedule
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Service Type">
                <select
                  value={serviceType}
                  onChange={(e) => {
                    const nextType = e.target.value as typeof serviceType;
                    setServiceType(nextType);
                    if (nextType === 'Day Tour' && dayTours[0]) {
                      setSelectedServiceTitle(dayTours[0].title);
                    } else if (nextType === 'Airport Transfer' && transferRoutes[0]) {
                      setSelectedServiceTitle(transferRoutes[0].title);
                    } else if (nextType === 'Multi-Day Package' && tourPackages[0]) {
                      setSelectedServiceTitle(tourPackages[0].title);
                    } else {
                      setSelectedServiceTitle('Custom Tailor-Made Sri Lanka Tour');
                    }
                  }}
                  className={inputBaseClasses}
                >
                  <option value="Multi-Day Package">Multi-Day Package</option>
                  <option value="Day Tour">Day Tour</option>
                  <option value="Airport Transfer">Airport Transfer</option>
                  <option value="Custom Tour">Custom Tour</option>
                </select>
              </FormField>

              <FormField label="Select Itinerary or Route">
                <select
                  value={matchedService.title}
                  onChange={(e) => setSelectedServiceTitle(e.target.value)}
                  className={inputBaseClasses}
                >
                  {serviceOptions.map((opt) => (
                    <option key={opt.title} value={opt.title}>
                      {opt.title} (From {formatPrice(opt.priceUsd)})
                    </option>
                  ))}
                </select>
              </FormField>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <FormField label="Start / Arrival Date" required>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className={inputBaseClasses}
                />
              </FormField>
              <FormField label="End / Departure Date">
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className={inputBaseClasses}
                />
              </FormField>
              <FormField label="Flight Number (Optional)">
                <input
                  type="text"
                  value={flightNumber}
                  onChange={(e) => setFlightNumber(e.target.value)}
                  placeholder="e.g. EK 650"
                  className={inputBaseClasses}
                />
              </FormField>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
              <FormField label="Pickup Location" className="sm:col-span-2">
                <input
                  type="text"
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  className={inputBaseClasses}
                />
              </FormField>
              <FormField label="Adults">
                <input
                  type="number"
                  min={1}
                  value={adults}
                  onChange={(e) => setAdults(Math.max(1, Number(e.target.value) || 1))}
                  className={inputBaseClasses}
                />
              </FormField>
              <FormField label="Children">
                <input
                  type="number"
                  min={0}
                  value={children}
                  onChange={(e) => setChildren(Math.max(0, Number(e.target.value) || 0))}
                  className={inputBaseClasses}
                />
              </FormField>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Preferred Vehicle Category">
                <select
                  value={vehicleId}
                  onChange={(e) => setVehicleId(e.target.value)}
                  className={inputBaseClasses}
                >
                  {vehicles.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name} (Up to {v.passengers} Pax / {v.luggage} Bags)
                    </option>
                  ))}
                </select>
              </FormField>
              <FormField label="Suitcases / Luggage Pieces">
                <input
                  type="number"
                  min={0}
                  value={luggageCount}
                  onChange={(e) => setLuggageCount(Math.max(0, Number(e.target.value) || 0))}
                  className={inputBaseClasses}
                />
              </FormField>
            </div>
          </div>

          <div className="rounded-2xl card-surface p-6 sm:p-8 space-y-5">
            <h2 className="font-serif text-xl font-semibold text-tertiary">
              2. Lead Guest Information
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Full Name" required>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Alexandra Wright"
                  className={inputBaseClasses}
                />
              </FormField>
              <FormField label="Email Address" required>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="guest@example.com"
                  className={inputBaseClasses}
                />
              </FormField>
              <FormField label="WhatsApp / Mobile Number" required>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+44 7700 900821"
                  className={inputBaseClasses}
                />
              </FormField>
              <FormField label="Country / Nationality">
                <input
                  type="text"
                  value={nationality}
                  onChange={(e) => setNationality(e.target.value)}
                  className={inputBaseClasses}
                />
              </FormField>
            </div>

            <FormField label="Special Requests or Hotel Name">
              <textarea
                rows={3}
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                placeholder="Child seat, wheelchair access, scenic train seats, or hotel preferences..."
                className={inputBaseClasses}
              />
            </FormField>

            {error && <p className="text-xs font-semibold text-error">{error}</p>}
          </div>
        </div>

        <aside className="lg:col-span-4">
          <div className="rounded-2xl bg-white p-6 card-surface border-t-4 border-t-primary space-y-5 lg:sticky lg:top-24">
            <h3 className="font-serif text-xl font-semibold text-tertiary">
              Reservation Summary
            </h3>

            <div className="rounded-xl bg-soft-grey p-4 space-y-2 text-xs">
              <p className="font-bold text-secondary uppercase tracking-wider">{serviceType}</p>
              <p className="text-sm font-bold text-tertiary">{matchedService.title}</p>
              <p className="flex items-center gap-1.5 text-on-surface-variant">
                <Calendar className="h-3.5 w-3.5 text-primary" />
                {startDate}
              </p>
              <p className="flex items-center gap-1.5 text-on-surface-variant">
                <Car className="h-3.5 w-3.5 text-primary" />
                {selectedVehicle?.name}
              </p>
            </div>

            <div className="border-t border-outline-variant/40 pt-4 flex items-baseline justify-between">
              <span className="text-xs font-bold uppercase text-outline">Starting Estimate</span>
              <span className="text-2xl font-bold text-primary tabular-nums">
                {formatPrice(matchedService.priceUsd)}
              </span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary-container px-5 py-3.5 text-sm font-bold text-white shadow-cta-blue hover:bg-tertiary transition-all disabled:opacity-60"
            >
              <span>{submitting ? 'Submitting...' : 'Submit Booking Request'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <div className="flex items-start gap-2 rounded-xl bg-surface p-3 text-[11px] text-on-surface-variant">
              <ShieldCheck className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
              <span>
                Your booking inquiry is saved directly with our Colombo dispatch desk for itinerary confirmation and quotation.
              </span>
            </div>
          </div>
        </aside>
      </form>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm text-outline">Loading booking form...</div>}>
      <BookingFormContent />
    </Suspense>
  );
}
