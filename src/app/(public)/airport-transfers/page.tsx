'use client';

import React, { useState } from 'react';
import { Search, ShieldCheck, PlaneLanding, Clock, CheckCircle2 } from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { TransferCard } from '@/components/public/TransferCard';
import { VehicleCard } from '@/components/public/VehicleCard';
import { FAQAccordion } from '@/components/public/FAQAccordion';
import { GENERAL_FAQS } from '@/data/operations';

export default function AirportTransfersPage() {
  const { transferRoutes, vehicles } = useAdminStore();
  const [search, setSearch] = useState('');

  const filteredRoutes = transferRoutes.filter(
    (r) =>
      r.active &&
      (r.title.toLowerCase().includes(search.toLowerCase()) ||
        r.destination.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="flex flex-col w-full">
      {/* Header Banner */}
      <section className="bg-tertiary text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-5">
          <div className="text-primary-fixed">
            <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Airport Transfers' }]} />
          </div>
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-champagne">
              <PlaneLanding className="h-3.5 w-3.5" />
              Bandaranaike International Airport (BIA / CMB)
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold leading-tight">
              Luxury Private Airport Transfers Across Sri Lanka
            </h1>
            <p className="text-sm sm:text-base text-primary-fixed leading-relaxed">
              Fixed all-inclusive rates with 24/7 arrival radar tracking, 60-minute complimentary wait time, expressway tolls covered, and uniformed chauffeur meet &amp; greet inside BIA Katunayake.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold text-champagne">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4" />
              60-Min Free Delay Buffer
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4" />
              Expressway Tolls Included
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              24/7 Katunayake Dispatch
            </span>
          </div>
        </div>
      </section>

      {/* Route Filter & 9 Routes Grid */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-tertiary">
              Select Your Transfer Route ({filteredRoutes.length})
            </h2>
            <p className="text-sm text-on-surface-variant">
              Choose your destination from Bandaranaike International Airport (CMB) to compare sedans, SUVs, and KDH vans.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="h-4 w-4 text-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Galle, Kandy, Ella..."
              className="w-full rounded-lg border border-outline-variant bg-white pl-9 pr-3 py-2.5 text-sm focus:border-primary-container focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredRoutes.map((route) => (
            <TransferCard key={route.id} route={route} />
          ))}
        </div>
      </section>

      {/* Executive Fleet Tiers */}
      <section className="bg-soft-grey py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-secondary">
              Pristine Fleet
            </span>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-tertiary">
              Executive Airport Transfer Vehicles
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.slice(0, 6).map((v) => (
              <VehicleCard key={v.id} vehicle={v} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6 lg:px-10 space-y-6">
        <h2 className="font-serif text-3xl font-semibold text-tertiary text-center">
          Airport Transfer FAQs
        </h2>
        <FAQAccordion items={GENERAL_FAQS.filter((f) => f.category !== 'Custom Tours')} />
      </section>
    </div>
  );
}
