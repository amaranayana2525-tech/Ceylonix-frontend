'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Luggage, SlidersHorizontal, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { PackageCard } from '@/components/public/PackageCard';
import { cn } from '@/lib/utils';

export default function TourPackagesPage() {
  const { tourPackages } = useAdminStore();
  const [durationFilter, setDurationFilter] = useState<'all' | 'short' | 'medium' | 'long'>('all');

  const published = tourPackages.filter((p) => p.published);
  const filtered = published.filter((p) => {
    if (durationFilter === 'short') return p.durationDays <= 5;
    if (durationFilter === 'medium') return p.durationDays >= 6 && p.durationDays <= 8;
    if (durationFilter === 'long') return p.durationDays >= 9;
    return true;
  });

  return (
    <div className="flex flex-col w-full">
      <section className="bg-tertiary text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-5">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Tour Packages' }]} />
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-champagne">
              <Luggage className="h-3.5 w-3.5" />
              Multi-Day Luxury Circuits
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold leading-tight">
              Curated Sri Lanka Multi-Day Tour Packages
            </h1>
            <p className="text-sm sm:text-base text-primary-fixed leading-relaxed">
              Every circuit pairs a dedicated late-model vehicle and SLTDA-certified chauffeur-guide with flexible pacing, boutique or 5-star hotel options, and 24/7 dispatch care.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-xs font-semibold text-champagne">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4" />
              Chauffeur Accommodation &amp; Meals Covered
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4" />
              100% Customizable Routes
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-10 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Packages' },
              { id: 'short', label: '5 Days (Express)' },
              { id: 'medium', label: '7 Days (Grand Circuit)' },
              { id: 'long', label: '10–14 Days (Complete Island)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setDurationFilter(tab.id as typeof durationFilter)}
                className={cn(
                  'rounded-full px-4 py-2 text-xs font-bold transition-colors',
                  durationFilter === tab.id
                    ? 'bg-primary text-white'
                    : 'bg-white border border-outline-variant/60 text-on-surface-variant hover:text-tertiary'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <Link
            href="/customize-tour"
            className="inline-flex items-center gap-2 rounded-lg bg-secondary px-4 py-2.5 text-xs font-bold text-white hover:bg-secondary-dark transition-colors"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Build Custom Itinerary</span>
          </Link>
        </div>

        <div className="space-y-6">
          {filtered.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </section>
    </div>
  );
}
