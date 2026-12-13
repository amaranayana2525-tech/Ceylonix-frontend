'use client';

import React, { useState } from 'react';
import { Search, Compass, ShieldCheck, Clock } from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { TourCard } from '@/components/public/TourCard';
import { cn } from '@/lib/utils';

export default function DayToursPage() {
  const { dayTours } = useAdminStore();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const published = dayTours.filter((t) => t.published);
  const categories = ['all', ...Array.from(new Set(published.map((t) => t.category)))];

  const filtered = published.filter((t) => {
    const matchesCat = category === 'all' || t.category === category;
    const matchesQuery =
      !search.trim() ||
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.subtitle.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="flex flex-col w-full">
      <section className="bg-tertiary text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-5">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Day Tours' }]} />
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-champagne">
              <Compass className="h-3.5 w-3.5" />
              Private Chauffeur Excursions
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold leading-tight">
              Private Day Tours in Sri Lanka
            </h1>
            <p className="text-sm sm:text-base text-primary-fixed leading-relaxed">
              Explore iconic UNESCO citadels, Dutch colonial ramparts, sacred royal temples, and coastal sanctuaries in a single effortless day with pickup from Colombo, Negombo, BIA, or Bentota.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-xs font-semibold text-champagne">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4" />
              100% Private Executive Fleet
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              Flexible Departure Times
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-10 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  'rounded-full px-4 py-2 text-xs font-bold transition-colors',
                  category === cat
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-white border border-outline-variant/60 text-on-surface-variant hover:text-tertiary'
                )}
              >
                {cat === 'all' ? 'All Day Tours' : cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="h-4 w-4 text-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Sigiriya, Galle, Kandy..."
              className="w-full rounded-lg border border-outline-variant bg-white pl-9 pr-3 py-2 text-sm focus:border-primary-container focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      </section>
    </div>
  );
}
