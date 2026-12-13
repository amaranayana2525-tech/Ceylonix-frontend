'use client';

import React, { useState } from 'react';
import { MapPin } from 'lucide-react';
import { INITIAL_DESTINATIONS } from '@/data/destinations';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { DestinationCard } from '@/components/public/DestinationCard';
import { cn } from '@/lib/utils';

export default function DestinationsPage() {
  const [region, setRegion] = useState('all');
  const regions = ['all', ...Array.from(new Set(INITIAL_DESTINATIONS.map((d) => d.region)))];

  const filtered = INITIAL_DESTINATIONS.filter(
    (d) => region === 'all' || d.region === region
  );

  return (
    <div className="flex flex-col w-full">
      <section className="bg-tertiary text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-4">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Destinations' }]} />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-champagne">
            <MapPin className="h-3.5 w-3.5" />
            Explore Sri Lanka Regions
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold">
            Curated Sri Lanka Destinations
          </h1>
          <p className="max-w-3xl text-sm sm:text-base text-primary-fixed leading-relaxed">
            From ancient royal citadels in the Cultural Triangle to misty tea plantations, leopard safaris, and UNESCO southern forts.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-10 space-y-8">
        <div className="flex flex-wrap gap-2">
          {regions.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRegion(r)}
              className={cn(
                'rounded-full px-4 py-2 text-xs font-bold transition-colors',
                region === r
                  ? 'bg-primary text-white'
                  : 'bg-white border border-outline-variant/60 text-on-surface-variant hover:text-tertiary'
              )}
            >
              {r === 'all' ? 'All Island Regions' : r}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      </section>
    </div>
  );
}
