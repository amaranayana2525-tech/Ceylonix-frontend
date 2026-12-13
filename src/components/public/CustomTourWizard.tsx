'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Check,
  MapPin,
  Minus,
  Plus,
  ArrowRight,
  ArrowLeft,
  Compass,
  Phone,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { INITIAL_DESTINATIONS } from '@/data/destinations';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useToast } from '@/context/ToastContext';
import { SafeImage } from '@/components/ui/SafeImage';
import { FormField, inputBaseClasses } from '@/components/ui/FormField';
import { cn, getWhatsAppUrl } from '@/lib/utils';
import { ApiError } from '@/services/apiClient';

const STEPS = [
  { num: 1, title: 'Travel Info' },
  { num: 2, title: 'Destinations' },
  { num: 3, title: 'Interests' },
  { num: 4, title: 'Preferences' },
  { num: 5, title: 'Guest Details' },
  { num: 6, title: 'Review & Submit' },
];

const PICKUP_HUBS = [
  { id: 'Bandaranaike Intl (CMB)', sub: 'VIP Chauffeur Meet' },
  { id: 'Colombo Hotel', sub: 'City Center Pickup' },
  { id: 'Mattala Airport (HRI)', sub: 'Southern Gateway' },
  { id: 'Private Villa / Other', sub: 'Door-to-door transfer' },
];

const INTEREST_OPTIONS = [
  'Ancient UNESCO Heritage',
  'Misty Tea Estates & Train',
  'Leopard & Elephant Safaris',
  'Boutique Beach & Whale Watching',
  'Colonial Architecture & Forts',
  'Ayurveda & Wellness Retreats',
  'Culinary & Spice Trails',
  'Photography & Scenic Passes',
];

const VEHICLE_TIERS = [
  'Executive Sedan (1–2 Pax)',
  'Luxury SUV — Toyota Prado 4x4',
  'Spacious Toyota KDH High-Roof Van',
  'VIP Lounge — Mercedes V-Class',
];

const ACCOMMODATION_TIERS = [
  'Chauffeur & Vehicle Only (Self-booked stays)',
  '4-Star Boutique & Heritage Hotels',
  '5-Star Luxury Resorts & Tea Bungalows',
];

const TRAVEL_PACES = [
  'Relaxed Luxury (2–3 nights per region)',
  'Balanced Explorer (Highlights at comfortable pace)',
  'Active Immersion (Sunrise climbs & safaris)',
];

export function CustomTourWizard({
  initialPickup,
  initialDate,
}: {
  initialPickup?: string;
  initialDate?: string;
}) {
  const router = useRouter();
  const { addCustomRequest } = useAdminStore();
  const { showToast } = useToast();

  const [step, setStep] = useState(1);

  // Step 1
  const [arrivalDate, setArrivalDate] = useState(initialDate || '2026-04-11');
  const [departureDate, setDepartureDate] = useState('2026-04-18');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [pickupHub, setPickupHub] = useState(initialPickup || PICKUP_HUBS[0].id);

  // Step 2
  const [selectedDestinations, setSelectedDestinations] = useState<string[]>([
    'Sigiriya',
    'Kandy',
    'Nuwara Eliya',
    'Galle',
  ]);

  // Step 3
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    'Ancient UNESCO Heritage',
    'Misty Tea Estates & Train',
  ]);

  // Step 4
  const [vehicleTier, setVehicleTier] = useState(VEHICLE_TIERS[1]);
  const [accommodationTier, setAccommodationTier] = useState(ACCOMMODATION_TIERS[1]);
  const [travelPace, setTravelPace] = useState(TRAVEL_PACES[1]);
  const [budgetEstimate, setBudgetEstimate] = useState('$1,500 – $2,800 USD');
  const [specialRequests, setSpecialRequests] = useState('');

  // Step 5
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [country, setCountry] = useState('United Kingdom');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const tripDays = (() => {
    const start = new Date(arrivalDate);
    const end = new Date(departureDate);
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    return Number.isFinite(diff) && diff > 0 ? diff : 7;
  })();

  const toggleDestination = (name: string) => {
    setSelectedDestinations((prev) =>
      prev.includes(name) ? prev.filter((d) => d !== name) : [...prev, name]
    );
  };

  const toggleInterest = (item: string) => {
    setSelectedInterests((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const goNext = () => {
    if (step === 2 && selectedDestinations.length === 0) {
      setError('Please select at least one destination in Sri Lanka.');
      return;
    }
    if (step === 5) {
      if (!customerName.trim() || !customerEmail.trim() || !customerPhone.trim()) {
        setError('Please complete your name, email, and phone/WhatsApp number.');
        return;
      }
    }
    setError('');
    setStep((s) => Math.min(6, s + 1));
  };

  const goPrev = () => {
    setError('');
    setStep((s) => Math.max(1, s - 1));
  };

  const handleSubmit = async () => {
    if (!customerName.trim() || !customerEmail.trim() || customerPhone.trim().length < 5) {
      setError('Missing guest contact details.');
      setStep(5);
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const created = await addCustomRequest({
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim(),
        customerPhone: customerPhone.trim(),
        country: country.trim() || 'International',
        arrivalDate,
        departureDate,
        adults,
        children,
        pickupHub,
        destinations: selectedDestinations,
        interests: selectedInterests,
        vehicleTier,
        accommodationTier,
        travelPace,
        budgetEstimate,
        specialRequests,
      });

      showToast(
        'Custom Journey Submitted',
        `Your bespoke blueprint ${created.reference} has been logged.`,
        'success'
      );
      const params = new URLSearchParams({
        ref: created.reference,
        type: 'Custom Tour',
        title: `${tripDays}-Day Custom Sri Lanka Itinerary`,
      });
      router.push(`/booking/confirmation?${params.toString()}`);
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : 'Unable to submit custom tour request. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Stepper Bar */}
      <div className="rounded-2xl bg-white p-3 sm:p-4 card-surface overflow-x-auto no-scrollbar">
        <div className="flex items-center justify-between gap-2 min-w-[600px]">
          {STEPS.map((s) => {
            const active = s.num === step;
            const done = s.num < step;
            return (
              <button
                key={s.num}
                type="button"
                onClick={() => {
                  if (s.num <= step) setStep(s.num);
                }}
                className={cn(
                  'flex flex-1 items-center gap-2.5 rounded-xl px-3 py-2.5 text-left transition-all',
                  active
                    ? 'bg-primary-fixed/60 text-primary'
                    : done
                      ? 'bg-surface-container-low text-tertiary hover:bg-surface-container'
                      : 'text-outline'
                )}
              >
                <span
                  className={cn(
                    'flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                    active
                      ? 'bg-primary text-white'
                      : done
                        ? 'bg-secondary text-white'
                        : 'bg-surface-container text-on-surface-variant'
                  )}
                >
                  {done ? <Check className="h-3.5 w-3.5" /> : s.num}
                </span>
                <span className="text-xs font-bold whitespace-nowrap">{s.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="rounded-2xl bg-white p-6 sm:p-8 card-surface space-y-6">
            {step === 1 && (
              <>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                      Step 1 of 6 · Travel Schedule
                    </span>
                    <h2 className="mt-1 font-serif text-2xl font-semibold text-tertiary">
                      When will you be journeying across Ceylon?
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormField label="Estimated Arrival Date" required>
                    <input
                      type="date"
                      value={arrivalDate}
                      onChange={(e) => setArrivalDate(e.target.value)}
                      className={inputBaseClasses}
                    />
                  </FormField>
                  <FormField label="Estimated Departure Date" required>
                    <input
                      type="date"
                      value={departureDate}
                      onChange={(e) => setDepartureDate(e.target.value)}
                      className={inputBaseClasses}
                    />
                  </FormField>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-soft-grey px-4 py-3 border border-outline-variant/40">
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-outline">
                      Calculated Itinerary Duration
                    </span>
                    <span className="text-sm font-bold text-tertiary">
                      {tripDays} Days / {Math.max(1, tripDays - 1)} Nights
                    </span>
                  </div>
                  <span className="rounded-full bg-secondary-fixed px-3 py-1 text-xs font-bold text-on-secondary-fixed">
                    Custom Pacing
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex items-center justify-between rounded-xl border border-outline-variant/60 p-4">
                    <div>
                      <span className="block text-sm font-bold text-tertiary">Adults</span>
                      <span className="text-xs text-outline">Ages 12 and above</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setAdults((a) => Math.max(1, a - 1))}
                        className="rounded-lg border border-outline-variant p-1.5 hover:bg-surface-container-low"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-7 text-center font-bold tabular-nums">{adults}</span>
                      <button
                        type="button"
                        onClick={() => setAdults((a) => Math.min(20, a + 1))}
                        className="rounded-lg border border-outline-variant p-1.5 hover:bg-surface-container-low"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-outline-variant/60 p-4">
                    <div>
                      <span className="block text-sm font-bold text-tertiary">Children</span>
                      <span className="text-xs text-outline">Ages 0 to 11</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setChildren((c) => Math.max(0, c - 1))}
                        className="rounded-lg border border-outline-variant p-1.5 hover:bg-surface-container-low"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-7 text-center font-bold tabular-nums">{children}</span>
                      <button
                        type="button"
                        onClick={() => setChildren((c) => Math.min(12, c + 1))}
                        className="rounded-lg border border-outline-variant p-1.5 hover:bg-surface-container-low"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">
                    Starting Point &amp; Arrival Hub
                  </span>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {PICKUP_HUBS.map((hub) => {
                      const active = pickupHub === hub.id;
                      return (
                        <button
                          key={hub.id}
                          type="button"
                          onClick={() => setPickupHub(hub.id)}
                          className={cn(
                            'rounded-xl border p-3.5 text-left transition-all',
                            active
                              ? 'border-primary bg-primary text-white shadow-sm'
                              : 'border-outline-variant/60 bg-white text-tertiary hover:border-primary-container'
                          )}
                        >
                          <span className="block text-xs font-bold">{hub.id}</span>
                          <span
                            className={cn(
                              'mt-1 block text-[11px]',
                              active ? 'text-primary-fixed' : 'text-on-surface-variant'
                            )}
                          >
                            {hub.sub}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                    Step 2 of 6 · Island Regions
                  </span>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-tertiary">
                    Select Your Preferred Destinations
                  </h2>
                  <p className="mt-1 text-sm text-on-surface-variant">
                    Tap to include or remove stops. Our travel architects optimize the driving sequence.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {INITIAL_DESTINATIONS.map((dest) => {
                    const selected = selectedDestinations.includes(dest.name);
                    return (
                      <button
                        key={dest.id}
                        type="button"
                        onClick={() => toggleDestination(dest.name)}
                        className={cn(
                          'group relative flex items-center gap-3.5 rounded-xl border p-3 text-left transition-all',
                          selected
                            ? 'border-primary bg-primary-fixed/30 ring-2 ring-primary/20'
                            : 'border-outline-variant/60 bg-white hover:border-primary-container'
                        )}
                      >
                        <SafeImage
                          src={dest.heroImage}
                          alt={dest.name}
                          fallbackTitle={dest.name}
                          className="h-16 w-20 shrink-0 rounded-lg object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-secondary">
                            {dest.region}
                          </span>
                          <h4 className="font-serif text-base font-semibold text-tertiary">
                            {dest.name}
                          </h4>
                          <p className="text-xs text-on-surface-variant line-clamp-1">
                            {dest.tagline}
                          </p>
                        </div>
                        <span
                          className={cn(
                            'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold',
                            selected
                              ? 'border-primary bg-primary text-white'
                              : 'border-outline-variant text-outline'
                          )}
                        >
                          {selected ? <Check className="h-3.5 w-3.5" /> : '+'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                    Step 3 of 6 · Travel Passions
                  </span>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-tertiary">
                    What Experiences Inspire You Most?
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {INTEREST_OPTIONS.map((item) => {
                    const active = selectedInterests.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleInterest(item)}
                        className={cn(
                          'flex items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm font-semibold transition-all',
                          active
                            ? 'border-primary bg-primary-fixed/40 text-primary'
                            : 'border-outline-variant/60 bg-white text-tertiary hover:bg-surface-container-low'
                        )}
                      >
                        <span>{item}</span>
                        {active && <Check className="h-4 w-4 text-primary shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {step === 4 && (
              <>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                    Step 4 of 6 · Fleet &amp; Stay Style
                  </span>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-tertiary">
                    Tailor Your Comfort &amp; Rhythm
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormField label="Preferred Vehicle Tier">
                    <select
                      value={vehicleTier}
                      onChange={(e) => setVehicleTier(e.target.value)}
                      className={inputBaseClasses}
                    >
                      {VEHICLE_TIERS.map((v) => (
                        <option key={v} value={v}>
                          {v}
                        </option>
                      ))}
                    </select>
                  </FormField>

                  <FormField label="Accommodation Preference">
                    <select
                      value={accommodationTier}
                      onChange={(e) => setAccommodationTier(e.target.value)}
                      className={inputBaseClasses}
                    >
                      {ACCOMMODATION_TIERS.map((a) => (
                        <option key={a} value={a}>
                          {a}
                        </option>
                      ))}
                    </select>
                  </FormField>

                  <FormField label="Travel Rhythm">
                    <select
                      value={travelPace}
                      onChange={(e) => setTravelPace(e.target.value)}
                      className={inputBaseClasses}
                    >
                      {TRAVEL_PACES.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </FormField>

                  <FormField label="Target Budget Range">
                    <select
                      value={budgetEstimate}
                      onChange={(e) => setBudgetEstimate(e.target.value)}
                      className={inputBaseClasses}
                    >
                      <option>$900 – $1,500 USD (Transport &amp; Chauffeur)</option>
                      <option>$1,500 – $2,800 USD</option>
                      <option>$2,800 – $5,000 USD</option>
                      <option>$5,000+ USD (Ultra-Luxury)</option>
                    </select>
                  </FormField>
                </div>

                <FormField label="Special Requests or Occasion Notes">
                  <textarea
                    rows={3}
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="Honeymoon celebration, child seat requirements, vegetarian dining, train ticket requests..."
                    className={inputBaseClasses}
                  />
                </FormField>
              </>
            )}

            {step === 5 && (
              <>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                    Step 5 of 6 · Guest Contact
                  </span>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-tertiary">
                    Where Should We Send Your Tailor-Made Proposal?
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormField label="Full Name" required>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Alexandra Wright"
                      className={inputBaseClasses}
                    />
                  </FormField>
                  <FormField label="Email Address" required>
                    <input
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={inputBaseClasses}
                    />
                  </FormField>
                  <FormField label="WhatsApp / Mobile Number" required>
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+44 7700 900077"
                      className={inputBaseClasses}
                    />
                  </FormField>
                  <FormField label="Country of Residence">
                    <input
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="United Kingdom"
                      className={inputBaseClasses}
                    />
                  </FormField>
                </div>
              </>
            )}

            {step === 6 && (
              <>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                    Step 6 of 6 · Final Blueprint Review
                  </span>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-tertiary">
                    Review Your Custom Sri Lanka Journey
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 rounded-xl bg-soft-grey p-5 border border-outline-variant/50 text-sm">
                  <div>
                    <span className="text-xs font-bold uppercase text-outline">Travel Dates</span>
                    <p className="font-semibold text-tertiary">
                      {arrivalDate} → {departureDate} ({tripDays} Days)
                    </p>
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-outline">Party &amp; Hub</span>
                    <p className="font-semibold text-tertiary">
                      {adults} Adults, {children} Children · {pickupHub}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-outline">Destinations</span>
                    <p className="font-semibold text-tertiary">
                      {selectedDestinations.join(' → ')}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-outline">Fleet &amp; Stays</span>
                    <p className="font-semibold text-tertiary">
                      {vehicleTier} · {accommodationTier}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-outline">Guest</span>
                    <p className="font-semibold text-tertiary">
                      {customerName} ({country})
                    </p>
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-outline">Contact</span>
                    <p className="font-semibold text-tertiary">
                      {customerEmail} · {customerPhone}
                    </p>
                  </div>
                </div>
              </>
            )}

            {error && (
              <div className="rounded-lg bg-error-container px-4 py-2.5 text-xs font-semibold text-on-error-container">
                {error}
              </div>
            )}

            <div className="flex items-center justify-between border-t border-outline-variant/40 pt-5">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-outline-variant px-4 py-2.5 text-sm font-semibold text-tertiary hover:bg-surface-container-low"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>
              ) : (
                <div />
              )}

              {step < 6 ? (
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-2 rounded-lg bg-primary-container px-6 py-2.5 text-sm font-bold text-white shadow-cta-blue hover:bg-tertiary transition-all"
                >
                  <span>Continue to Step {step + 1}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-lg bg-secondary px-7 py-3 text-sm font-bold text-white shadow-sm hover:bg-secondary-dark transition-all disabled:opacity-60"
                >
                  <span>{submitting ? 'Submitting...' : 'Submit Custom Tour Request'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Live Right-Hand Blueprint Summary */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="rounded-2xl bg-white p-6 card-surface border-t-4 border-t-secondary">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-secondary">
                  Live Blueprint
                </span>
                <h3 className="font-serif text-lg font-semibold text-tertiary">
                  Your Journey Summary
                </h3>
              </div>
              <Compass className="h-5 w-5 text-primary" />
            </div>

            <div className="rounded-xl bg-soft-grey p-4 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold uppercase text-outline">Trip Span</span>
                <span className="rounded-full bg-primary-fixed px-2.5 py-0.5 font-bold text-primary">
                  {tripDays} Days
                </span>
              </div>
              <p className="font-semibold text-tertiary">
                {arrivalDate} → {departureDate}
              </p>
              <p className="text-on-surface-variant">
                {adults} Adults · {children} Children
              </p>
            </div>

            <div className="mt-4">
              <span className="block text-xs font-bold text-tertiary mb-2">
                Selected Stops ({selectedDestinations.length})
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedDestinations.map((stop) => (
                  <span
                    key={stop}
                    className="inline-flex items-center gap-1 rounded-full bg-surface-container-low px-2.5 py-1 text-[11px] font-semibold text-tertiary"
                  >
                    <MapPin className="h-3 w-3 text-secondary" />
                    {stop}
                  </span>
                ))}
              </div>
            </div>

            <dl className="mt-4 space-y-2 border-t border-outline-variant/40 pt-4 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-outline">Fleet Tier:</dt>
                <dd className="font-semibold text-tertiary text-right">{vehicleTier}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-outline">Stay Tier:</dt>
                <dd className="font-semibold text-tertiary text-right">{accommodationTier}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-outline">Dedicated Chauffeur:</dt>
                <dd className="font-semibold text-secondary text-right">Included (English)</dd>
              </div>
            </dl>

            <ul className="mt-4 space-y-1.5 border-t border-outline-variant/40 pt-4 text-[11px] text-on-surface-variant">
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-primary shrink-0" />
                Air-conditioned private modern fleet
              </li>
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-primary shrink-0" />
                Fuel, highway tolls &amp; parking included
              </li>
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-primary shrink-0" />
                Zero commitment quote within 3 hours
              </li>
            </ul>
          </div>

          <div className="rounded-2xl bg-tertiary p-6 text-white space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-champagne">
              Speak To A Planner Now
            </span>
            <h4 className="font-serif text-lg font-semibold">
              Prefer bespoke phone planning?
            </h4>
            <p className="text-xs text-primary-fixed leading-relaxed">
              Our Colombo concierge can craft your multi-week route in real time over WhatsApp or phone.
            </p>
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <a
                href={getWhatsAppUrl('Hello Ceylonix Drive, please help me plan a custom Sri Lanka tour.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-secondary px-3 py-2.5 text-xs font-bold text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
              <a
                href="tel:+94771234567"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-tertiary-container px-3 py-2.5 text-xs font-bold text-white"
              >
                <Phone className="h-3.5 w-3.5 text-champagne" />
                Call Now
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
