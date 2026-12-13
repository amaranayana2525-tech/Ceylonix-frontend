'use client';

import React, { use } from 'react';
import Link from 'next/link';
import {
  MapPin,
  Sun,
  Clock,
  Mountain,
  CheckCircle2,
  ArrowRight,
  PlaneLanding,
} from 'lucide-react';
import { INITIAL_DESTINATIONS } from '@/data/destinations';
import { useAdminStore } from '@/context/AdminStoreContext';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ImageGallery } from '@/components/public/ImageGallery';
import { TourCard } from '@/components/public/TourCard';

export default function DestinationDetailPage({
  params,
}: {
  params: Promise<{ 'destination-slug': string }>;
}) {
  const { 'destination-slug': destinationSlug } = use(params);
  const { dayTours, tourPackages, transferRoutes } = useAdminStore();

  const destination = INITIAL_DESTINATIONS.find((d) => d.slug === destinationSlug);

  if (!destination) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl font-semibold text-tertiary">
          Destination Guide Not Found
        </h1>
        <Link
          href="/destinations"
          className="inline-flex rounded-lg bg-primary-container px-5 py-2.5 text-sm font-bold text-white"
        >
          View All Destinations
        </Link>
      </div>
    );
  }

  const linkedTours = dayTours.filter((t) =>
    destination.featuredTourSlugs.includes(t.slug)
  );
  const linkedPackages = tourPackages.filter((p) =>
    destination.featuredPackageSlugs.includes(p.slug)
  );
  const linkedTransfer = transferRoutes.find((r) => r.slug === destination.transferSlug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10 space-y-12">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Destinations', href: '/destinations' },
          { label: destination.name },
        ]}
      />

      {/* Hero Info */}
      <div className="space-y-5">
        <div className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary-fixed px-3 py-1 text-xs font-bold uppercase tracking-wider text-on-secondary-fixed">
            <MapPin className="h-3.5 w-3.5" />
            {destination.region}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-tertiary">
            {destination.name} — {destination.tagline}
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
            {destination.overview}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl card-surface p-4 flex items-center gap-3">
            <Sun className="h-5 w-5 text-secondary shrink-0" />
            <div>
              <span className="block text-[10px] font-bold uppercase text-outline">
                Best Season
              </span>
              <span className="text-xs font-bold text-tertiary">
                {destination.bestTimeToVisit}
              </span>
            </div>
          </div>
          <div className="rounded-xl card-surface p-4 flex items-center gap-3">
            <Mountain className="h-5 w-5 text-primary shrink-0" />
            <div>
              <span className="block text-[10px] font-bold uppercase text-outline">
                Climate &amp; Elevation
              </span>
              <span className="text-xs font-bold text-tertiary">
                {destination.elevationOrClimate}
              </span>
            </div>
          </div>
          <div className="rounded-xl card-surface p-4 flex items-center gap-3">
            <Clock className="h-5 w-5 text-primary shrink-0" />
            <div>
              <span className="block text-[10px] font-bold uppercase text-outline">
                Drive from Colombo
              </span>
              <span className="text-xs font-bold text-tertiary">
                {destination.driveFromColombo}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery */}
      <ImageGallery
        images={destination.gallery}
        title={destination.name}
        badge={destination.region}
      />

      {/* Attractions & Travel Tips */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-tertiary">
            Must-Experience Attractions in {destination.name}
          </h2>
          <div className="space-y-4">
            {destination.topAttractions.map((att) => (
              <div key={att.name} className="rounded-2xl card-surface p-6 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-xl font-semibold text-tertiary">{att.name}</h3>
                  <span className="rounded-full bg-soft-grey px-3 py-1 text-xs font-bold text-primary">
                    {att.duration}
                  </span>
                </div>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {att.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-5">
          <div className="rounded-2xl card-surface p-6 space-y-4">
            <h3 className="font-serif text-xl font-semibold text-tertiary">
              Chauffeur Travel Tips
            </h3>
            <ul className="space-y-3">
              {destination.travelTips.map((tip) => (
                <li key={tip} className="flex items-start gap-2.5 text-sm text-on-surface-variant">
                  <CheckCircle2 className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {linkedTransfer && (
            <div className="rounded-2xl bg-tertiary p-6 text-white space-y-3">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-champagne">
                <PlaneLanding className="h-3.5 w-3.5" />
                Direct Airport Transfer
              </span>
              <h4 className="font-serif text-lg font-semibold">{linkedTransfer.title}</h4>
              <p className="text-xs text-primary-fixed">
                {linkedTransfer.travelTime} via {linkedTransfer.highway}
              </p>
              <Link
                href={`/airport-transfers/${linkedTransfer.slug}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-secondary px-4 py-2 text-xs font-bold text-white"
              >
                <span>View Fixed Rates</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}

          <div className="rounded-2xl card-surface p-6 space-y-3">
            <h4 className="font-serif text-lg font-semibold text-tertiary">
              Include {destination.name} in a Custom Route
            </h4>
            <p className="text-xs text-on-surface-variant">
              Pair {destination.name} with nearby cultural, tea-country, or beach regions.
            </p>
            <Link
              href="/customize-tour"
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary-container px-4 py-2.5 text-xs font-bold text-white"
            >
              <span>Start Custom Builder</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </aside>
      </div>

      {/* Linked Tours & Packages */}
      {linkedTours.length > 0 && (
        <section className="space-y-5 pt-4 border-t border-outline-variant/40">
          <h2 className="font-serif text-2xl font-semibold text-tertiary">
            Day Tours Featuring {destination.name}
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {linkedTours.map((t) => (
              <TourCard key={t.id} tour={t} />
            ))}
          </div>
        </section>
      )}

      {linkedPackages.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-tertiary">
            Multi-Day Packages Visiting {destination.name}
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {linkedPackages.map((p) => (
              <Link
                key={p.id}
                href={`/tour-packages/${p.slug}`}
                className="rounded-2xl card-surface card-hover p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase text-secondary">
                    {p.durationDays} Days / {p.durationNights} Nights
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-tertiary">{p.title}</h3>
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
