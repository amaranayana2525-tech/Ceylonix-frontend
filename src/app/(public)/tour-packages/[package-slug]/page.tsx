'use client';

import React, { use } from 'react';
import Link from 'next/link';
import {
  Calendar,
  MapPin,
  Car,
  Sparkles,
  BadgeCheck,
  SlidersHorizontal,
  ArrowRight,
} from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useCurrency } from '@/context/CurrencyContext';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ImageGallery } from '@/components/public/ImageGallery';
import { ItineraryTimeline } from '@/components/public/ItineraryTimeline';
import { IncludedExcludedList } from '@/components/public/IncludedExcludedList';
import { TourBookingPanel } from '@/components/public/TourBookingPanel';
import { FAQAccordion } from '@/components/public/FAQAccordion';

export default function TourPackageDetailPage({
  params,
}: {
  params: Promise<{ 'package-slug': string }>;
}) {
  const { 'package-slug': packageSlug } = use(params);
  const { tourPackages } = useAdminStore();
  const { formatPrice } = useCurrency();

  const pkg = tourPackages.find((p) => p.slug === packageSlug);

  if (!pkg) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl font-semibold text-tertiary">
          Tour Package Not Found
        </h1>
        <Link
          href="/tour-packages"
          className="inline-flex rounded-lg bg-primary-container px-5 py-2.5 text-sm font-bold text-white"
        >
          View All Tour Packages
        </Link>
      </div>
    );
  }

  const related = tourPackages.filter((p) => p.slug !== pkg.slug && p.published);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10 space-y-12">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Tour Packages', href: '/tour-packages' },
          { label: pkg.title },
        ]}
      />

      {/* Hero Heading */}
      <div className="space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl space-y-2.5">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">
              Curated Private Itinerary · {pkg.theme}
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-tertiary leading-tight">
              {pkg.title}
            </h1>
            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
              {pkg.subtitle}
            </p>
          </div>
          {pkg.customizable && (
            <Link
              href={`/customize-tour?base=${pkg.slug}`}
              className="inline-flex items-center gap-2 rounded-lg bg-secondary px-5 py-3 text-xs font-bold text-white hover:bg-secondary-dark transition-colors shrink-0 self-start"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>Customize This Circuit</span>
            </Link>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          <div className="rounded-xl card-surface p-3.5 flex items-center gap-3">
            <Calendar className="h-5 w-5 text-primary shrink-0" />
            <div>
              <span className="block text-[10px] font-bold uppercase text-outline">Duration</span>
              <span className="text-xs font-bold text-tertiary">
                {pkg.durationDays} Days / {pkg.durationNights} Nights
              </span>
            </div>
          </div>
          <div className="rounded-xl card-surface p-3.5 flex items-center gap-3">
            <MapPin className="h-5 w-5 text-primary shrink-0" />
            <div>
              <span className="block text-[10px] font-bold uppercase text-outline">Pickup</span>
              <span className="text-xs font-bold text-tertiary">BIA Airport / Colombo</span>
            </div>
          </div>
          <div className="rounded-xl card-surface p-3.5 flex items-center gap-3">
            <Car className="h-5 w-5 text-primary shrink-0" />
            <div>
              <span className="block text-[10px] font-bold uppercase text-outline">Fleet Tier</span>
              <span className="text-xs font-bold text-tertiary">Sedan / Prado / KDH</span>
            </div>
          </div>
          <div className="rounded-xl card-surface p-3.5 flex items-center gap-3">
            <BadgeCheck className="h-5 w-5 text-primary shrink-0" />
            <div>
              <span className="block text-[10px] font-bold uppercase text-outline">Chauffeur</span>
              <span className="text-xs font-bold text-tertiary">SLTDA Licensed</span>
            </div>
          </div>
          <div className="rounded-xl card-surface p-3.5 flex items-center gap-3 col-span-2 sm:col-span-1">
            <Sparkles className="h-5 w-5 text-secondary shrink-0" />
            <div>
              <span className="block text-[10px] font-bold uppercase text-outline">Total Route</span>
              <span className="text-xs font-bold text-tertiary tabular-nums">
                ~{pkg.totalDistanceKm} km
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery */}
      <ImageGallery
        images={pkg.gallery}
        title={pkg.title}
        badge={`${pkg.durationDays} Days Private Circuit`}
      />

      {/* Body + Sticky Quote Panel */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-12">
          {/* Overview & Route Corridor */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-tertiary">
              The Journey Profile
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-on-surface-variant">
              {pkg.overview}
            </p>
            <div className="rounded-2xl bg-soft-grey p-5 border border-outline-variant/50 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-tertiary">
                  Curated Route Corridor
                </span>
                <span className="text-xs font-bold text-primary tabular-nums">
                  {pkg.totalDistanceKm} km · Avg Drive {pkg.avgDailyDrive}/day
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-tertiary">
                {pkg.routeStops.map((stop, idx) => (
                  <React.Fragment key={`${stop}-${idx}`}>
                    {idx > 0 && <span className="text-secondary">→</span>}
                    <span className="rounded-full bg-white px-3 py-1 border border-outline-variant/60">
                      {stop}
                    </span>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </section>

          {/* Day-by-Day Itinerary */}
          <section className="space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                Day-by-Day Master Schedule
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-tertiary">
                Detailed Tour Itinerary
              </h2>
            </div>
            <ItineraryTimeline steps={pkg.days} mode="package" />
          </section>

          {/* Accommodation Options */}
          <section className="space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                Tailored Hospitality
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-tertiary">
                Accommodation Options
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {pkg.accommodationTiers.map((tier) => (
                <div key={tier.id} className="rounded-2xl card-surface p-5 flex flex-col justify-between">
                  <div>
                    <span className="inline-block rounded-full bg-secondary-fixed px-2.5 py-0.5 text-[10px] font-bold uppercase text-on-secondary-fixed">
                      {tier.badge || 'Flexible Option'}
                    </span>
                    <h3 className="mt-2 font-serif text-lg font-semibold text-tertiary">
                      {tier.label}
                    </h3>
                    <p className="mt-2 text-xs text-on-surface-variant leading-relaxed">
                      {tier.description}
                    </p>
                  </div>
                  <div className="mt-4 border-t border-soft-grey pt-3">
                    <span className="block text-[10px] font-bold uppercase text-outline">
                      Representative Stays
                    </span>
                    <p className="text-xs font-semibold text-tertiary mt-0.5">
                      {tier.sampleProperties}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Inclusions & Exclusions */}
          <IncludedExcludedList inclusions={pkg.inclusions} exclusions={pkg.exclusions} />

          {/* Optional Upgrades */}
          {pkg.optionalUpgrades.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-tertiary">
                Optional Curated Upgrades
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {pkg.optionalUpgrades.map((up) => (
                  <div key={up.id} className="rounded-2xl card-surface p-5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-secondary">{up.duration}</span>
                      <span className="text-sm font-bold text-primary tabular-nums">
                        +{formatPrice(up.priceUsd)}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-tertiary">{up.name}</h3>
                    <p className="text-xs text-on-surface-variant">{up.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Customize CTA */}
          <div className="rounded-2xl bg-tertiary p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-champagne">
                100% Tailor-Made Freedom
              </span>
              <h3 className="mt-1 font-serif text-2xl font-semibold">
                Want to fine-tune this route to match your flight?
              </h3>
              <p className="mt-1 text-xs text-primary-fixed">
                Add extra beach days, swap hotel tiers, or upgrade to a Toyota Prado 4x4.
              </p>
            </div>
            <Link
              href={`/customize-tour?base=${pkg.slug}`}
              className="inline-flex items-center gap-2 rounded-lg bg-secondary px-5 py-3 text-xs font-bold text-white hover:bg-sunset-gold shrink-0"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>Customize Itinerary</span>
            </Link>
          </div>

          {/* FAQs */}
          {pkg.faqs.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-tertiary">
                Package FAQs
              </h2>
              <FAQAccordion items={pkg.faqs} />
            </section>
          )}
        </div>

        {/* Sticky Quotation Panel */}
        <div className="lg:col-span-4">
          <TourBookingPanel
            serviceType="Multi-Day Package"
            title={pkg.title}
            slug={pkg.slug}
            basePriceUsd={pkg.startingPriceUsd}
            durationLabel={`${pkg.durationDays} Days / ${pkg.durationNights} Nights`}
          />
        </div>
      </div>

      {/* Related Packages */}
      {related.length > 0 && (
        <section className="space-y-5 pt-6 border-t border-outline-variant/40">
          <h2 className="font-serif text-2xl font-semibold text-tertiary">
            Related Multi-Day Journeys
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/tour-packages/${item.slug}`}
                className="group rounded-2xl card-surface card-hover p-6 flex items-center justify-between gap-4"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-secondary">
                    {item.durationDays} Days / {item.durationNights} Nights
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-tertiary group-hover:text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-on-surface-variant line-clamp-2">
                    {item.subtitle}
                  </p>
                </div>
                <ArrowRight className="h-5 w-5 text-primary shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
