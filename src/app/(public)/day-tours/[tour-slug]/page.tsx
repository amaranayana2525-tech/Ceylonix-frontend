'use client';

import React, { use } from 'react';
import Link from 'next/link';
import {
  Clock,
  MapPin,
  Car,
  Languages,
  CalendarCheck,
  Sparkles,
  SlidersHorizontal,
} from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useCurrency } from '@/context/CurrencyContext';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ImageGallery } from '@/components/public/ImageGallery';
import { ItineraryTimeline } from '@/components/public/ItineraryTimeline';
import { IncludedExcludedList } from '@/components/public/IncludedExcludedList';
import { TourBookingPanel } from '@/components/public/TourBookingPanel';
import { FAQAccordion } from '@/components/public/FAQAccordion';
import { TourCard } from '@/components/public/TourCard';

export default function DayTourDetailPage({
  params,
}: {
  params: Promise<{ 'tour-slug': string }>;
}) {
  const { 'tour-slug': tourSlug } = use(params);
  const { dayTours } = useAdminStore();
  const { formatPrice } = useCurrency();

  const tour = dayTours.find((t) => t.slug === tourSlug);

  if (!tour) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl font-semibold text-tertiary">Day Tour Not Found</h1>
        <p className="text-sm text-on-surface-variant">
          Explore all private Ceylonix Drive day excursions across Sri Lanka.
        </p>
        <Link
          href="/day-tours"
          className="inline-flex rounded-lg bg-primary-container px-5 py-2.5 text-sm font-bold text-white"
        >
          Browse All Day Tours
        </Link>
      </div>
    );
  }

  const related = dayTours.filter((t) => t.slug !== tour.slug && t.published).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10 space-y-12">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Day Tours', href: '/day-tours' },
          { label: tour.title },
        ]}
      />

      {/* Title & Summary Badges */}
      <div className="space-y-5">
        <div className="max-w-4xl space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">
            Private Ceylonix Excursion · {tour.category}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-tertiary leading-tight">
            {tour.title}
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
            {tour.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          <div className="rounded-xl card-surface p-3.5 flex items-center gap-3">
            <Clock className="h-5 w-5 text-primary shrink-0" />
            <div>
              <span className="block text-[10px] font-bold uppercase text-outline">Duration</span>
              <span className="text-xs font-bold text-tertiary">{tour.duration}</span>
            </div>
          </div>
          <div className="rounded-xl card-surface p-3.5 flex items-center gap-3">
            <MapPin className="h-5 w-5 text-primary shrink-0" />
            <div>
              <span className="block text-[10px] font-bold uppercase text-outline">Pickup</span>
              <span className="text-xs font-bold text-tertiary">{tour.pickupAreas.join(', ')}</span>
            </div>
          </div>
          <div className="rounded-xl card-surface p-3.5 flex items-center gap-3">
            <Car className="h-5 w-5 text-primary shrink-0" />
            <div>
              <span className="block text-[10px] font-bold uppercase text-outline">Private Fleet</span>
              <span className="text-xs font-bold text-tertiary">Sedan / SUV / VIP</span>
            </div>
          </div>
          <div className="rounded-xl card-surface p-3.5 flex items-center gap-3">
            <Languages className="h-5 w-5 text-primary shrink-0" />
            <div>
              <span className="block text-[10px] font-bold uppercase text-outline">Chauffeur</span>
              <span className="text-xs font-bold text-tertiary">Fluent English</span>
            </div>
          </div>
          <div className="rounded-xl card-surface p-3.5 flex items-center gap-3 col-span-2 sm:col-span-1">
            <CalendarCheck className="h-5 w-5 text-secondary shrink-0" />
            <div>
              <span className="block text-[10px] font-bold uppercase text-outline">Flexibility</span>
              <span className="text-xs font-bold text-tertiary">Free 24h Cancel</span>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery */}
      <ImageGallery images={tour.gallery} title={tour.title} badge={tour.category} />

      {/* Main Content + Sticky Booking Panel */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-12">
          {/* Overview */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-tertiary">
              Experience Overview
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-on-surface-variant">
              {tour.overview}
            </p>
            <div className="rounded-xl bg-soft-grey p-4 border border-outline-variant/50 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="block text-[10px] font-bold uppercase text-outline">
                  Route Corridor
                </span>
                <p className="text-sm font-bold text-tertiary">{tour.routeSummary}</p>
              </div>
              <div className="text-right">
                <span className="block text-[10px] font-bold uppercase text-outline">
                  Round-Trip Mileage
                </span>
                <p className="text-sm font-bold text-primary tabular-nums">
                  ~{tour.mileageKm} km · {tour.driveHours}
                </p>
              </div>
            </div>
          </section>

          {/* Highlights */}
          <section className="space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                Curated Moments
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-tertiary">
                Excursion Highlights
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {tour.highlights.map((h) => (
                <div key={h.title} className="rounded-2xl card-surface p-5 space-y-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-secondary-fixed px-2.5 py-0.5 text-[10px] font-bold uppercase text-on-secondary-fixed">
                    <Sparkles className="h-3 w-3" />
                    {h.subtitle}
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-tertiary">{h.title}</h3>
                  <p className="text-xs leading-relaxed text-on-surface-variant">{h.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Detailed Day Itinerary */}
          <section className="space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                Sample Pacing
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-tertiary">
                Detailed Day Itinerary
              </h2>
            </div>
            <ItineraryTimeline steps={tour.itinerary} mode="day-tour" />
          </section>

          {/* Included / Excluded */}
          <IncludedExcludedList inclusions={tour.inclusions} exclusions={tour.exclusions} />

          {/* Optional Add-ons */}
          {tour.addons.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-tertiary">
                Curated Excursion Add-Ons
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {tour.addons.map((addon) => (
                  <div key={addon.id} className="rounded-2xl card-surface p-5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-secondary">
                        {addon.badge || addon.duration}
                      </span>
                      <span className="text-sm font-bold text-primary tabular-nums">
                        {addon.priceUsd === 0
                          ? 'Complimentary'
                          : `+${formatPrice(addon.priceUsd)}`}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-tertiary">{addon.name}</h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      {addon.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Prep Tips */}
          {tour.preparationTips.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-tertiary">
                Essential Guest Preparation
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {tour.preparationTips.map((tip) => (
                  <div key={tip.title} className="rounded-xl bg-soft-grey p-4 border border-outline-variant/40">
                    <h3 className="text-sm font-bold text-tertiary">{tip.title}</h3>
                    <p className="mt-1 text-xs text-on-surface-variant leading-relaxed">
                      {tip.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Customize CTA */}
          <div className="rounded-2xl bg-tertiary p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-champagne">
                Tailor Your Private Day
              </span>
              <h3 className="mt-1 font-serif text-2xl font-semibold">
                Want to combine stops or finish in another city?
              </h3>
              <p className="mt-1 text-xs text-primary-fixed">
                Upgrade to a Prado 4x4 or extend this day tour into a multi-day highland route.
              </p>
            </div>
            <Link
              href={`/customize-tour?base=${tour.slug}`}
              className="inline-flex items-center gap-2 rounded-lg bg-secondary px-5 py-3 text-xs font-bold text-white hover:bg-sunset-gold shrink-0"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>Customize This Plan</span>
            </Link>
          </div>

          {/* FAQs */}
          {tour.faqs.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-tertiary">
                Tour Questions &amp; Answers
              </h2>
              <FAQAccordion items={tour.faqs} />
            </section>
          )}
        </div>

        {/* Sticky Booking Panel */}
        <div className="lg:col-span-4">
          <TourBookingPanel
            serviceType="Day Tour"
            title={tour.title}
            slug={tour.slug}
            basePriceUsd={tour.priceUsd}
            vehicleOptions={tour.vehicleRates}
            pickupOptions={tour.pickupAreas}
            durationLabel={tour.duration}
          />
        </div>
      </div>

      {/* Related Day Tours */}
      <section className="space-y-5 pt-6 border-t border-outline-variant/40">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl font-semibold text-tertiary">
            Alternative Private Day Journeys
          </h2>
          <Link href="/day-tours" className="text-xs font-bold text-primary hover:underline">
            View All Day Tours →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <TourCard key={item.id} tour={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
