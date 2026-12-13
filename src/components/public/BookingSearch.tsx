'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Compass,
  PlaneLanding,
  Car,
  SlidersHorizontal,
  MapPin,
  Calendar,
  Users,
  Search,
} from 'lucide-react';
import { cn } from '@/lib/utils';

type SearchTab = 'tours' | 'transfer' | 'day-trip' | 'custom';

export function BookingSearch() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<SearchTab>('tours');
  const [selection, setSelection] = useState('07-days-best-of-sri-lanka');
  const [transferRoute, setTransferRoute] = useState('bia-to-colombo');
  const [dayTour, setDayTour] = useState('sigiriya-dambulla');
  const [pickup, setPickup] = useState('Bandaranaike Intl Airport (BIA)');
  const [date, setDate] = useState('2026-02-15');
  const [guests, setGuests] = useState('2 Adults (Executive Sedan)');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === 'tours') {
      router.push(`/tour-packages/${selection}`);
    } else if (activeTab === 'transfer') {
      router.push(`/airport-transfers/${transferRoute}`);
    } else if (activeTab === 'day-trip') {
      router.push(`/day-tours/${dayTour}`);
    } else {
      const params = new URLSearchParams({ pickup, date, guests });
      router.push(`/customize-tour?${params.toString()}`);
    }
  };

  const tabs: { id: SearchTab; label: string; icon: React.ReactNode }[] = [
    { id: 'tours', label: 'Private Island Tour', icon: <Compass className="h-4 w-4" /> },
    { id: 'transfer', label: 'Airport Transfer', icon: <PlaneLanding className="h-4 w-4" /> },
    { id: 'day-trip', label: 'Day Excursion', icon: <Car className="h-4 w-4" /> },
    { id: 'custom', label: 'Custom Route', icon: <SlidersHorizontal className="h-4 w-4" /> },
  ];

  return (
    <div className="w-full max-w-5xl rounded-2xl bg-white p-5 sm:p-6 lg:p-8 shadow-modal border border-champagne/25 text-left">
      <div className="flex items-center gap-2 pb-5 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-all',
                active
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-surface-container-low text-on-surface-variant hover:text-tertiary'
              )}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-3 space-y-1.5">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
            {activeTab === 'transfer'
              ? 'Transfer Route'
              : activeTab === 'day-trip'
                ? 'Day Tour'
                : activeTab === 'custom'
                  ? 'Trip Style'
                  : 'Tour Package'}
          </label>
          <div className="flex items-center rounded-lg bg-surface-container-low border border-outline-variant/50 px-3 py-2.5">
            <Compass className="h-4 w-4 text-primary mr-2 shrink-0" />
            {activeTab === 'tours' && (
              <select
                value={selection}
                onChange={(e) => setSelection(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-on-surface focus:outline-none"
              >
                <option value="05-days-cultural-hill-country">05 Days – Cultural &amp; Hill Country</option>
                <option value="07-days-best-of-sri-lanka">07 Days – Best of Sri Lanka</option>
                <option value="10-14-days-complete-island-explorer">10–14 Days – Complete Island</option>
              </select>
            )}
            {activeTab === 'transfer' && (
              <select
                value={transferRoute}
                onChange={(e) => setTransferRoute(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-on-surface focus:outline-none"
              >
                <option value="bia-to-colombo">BIA to Colombo</option>
                <option value="bia-to-negombo">BIA to Negombo</option>
                <option value="bia-to-kandy">BIA to Kandy</option>
                <option value="bia-to-sigiriya">BIA to Sigiriya</option>
                <option value="bia-to-galle">BIA to Galle</option>
                <option value="bia-to-mirissa">BIA to Mirissa</option>
                <option value="bia-to-weligama">BIA to Weligama</option>
                <option value="bia-to-ella">BIA to Ella</option>
                <option value="bia-to-nuwara-eliya">BIA to Nuwara Eliya</option>
              </select>
            )}
            {activeTab === 'day-trip' && (
              <select
                value={dayTour}
                onChange={(e) => setDayTour(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-on-surface focus:outline-none"
              >
                <option value="sigiriya-dambulla">Sigiriya &amp; Dambulla Day Tour</option>
                <option value="galle-down-south">Galle &amp; Down South Day Tour</option>
                <option value="kandy-cultural">Kandy Cultural Day Tour</option>
                <option value="colombo-city">Colombo City Tour</option>
              </select>
            )}
            {activeTab === 'custom' && (
              <select
                defaultValue="Tailor-Made Multi-Stop"
                className="w-full bg-transparent text-sm font-semibold text-on-surface focus:outline-none"
              >
                <option>Tailor-Made Multi-Stop</option>
                <option>Honeymoon &amp; Tea Trails</option>
                <option>Family Wildlife &amp; Beach</option>
              </select>
            )}
          </div>
        </div>

        <div className="lg:col-span-3 space-y-1.5">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
            Pickup Location
          </label>
          <div className="flex items-center rounded-lg bg-surface-container-low border border-outline-variant/50 px-3 py-2.5">
            <MapPin className="h-4 w-4 text-primary mr-2 shrink-0" />
            <select
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              className="w-full bg-transparent text-sm font-semibold text-on-surface focus:outline-none"
            >
              <option>Bandaranaike Intl Airport (BIA)</option>
              <option>Colombo City Hotels</option>
              <option>Negombo Beach Hotels</option>
              <option>Kandy Hill Capital</option>
              <option>Galle Fort / Unawatuna</option>
              <option>Bentota / Ahungalla</option>
            </select>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-1.5">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
            Start Date
          </label>
          <div className="flex items-center rounded-lg bg-surface-container-low border border-outline-variant/50 px-3 py-2.5">
            <Calendar className="h-4 w-4 text-primary mr-2 shrink-0" />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-transparent text-sm font-semibold text-on-surface focus:outline-none"
            />
          </div>
        </div>

        <div className="lg:col-span-2 space-y-1.5">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
            Travellers
          </label>
          <div className="flex items-center rounded-lg bg-surface-container-low border border-outline-variant/50 px-3 py-2.5">
            <Users className="h-4 w-4 text-primary mr-2 shrink-0" />
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full bg-transparent text-sm font-semibold text-on-surface focus:outline-none"
            >
              <option>2 Adults (Executive Sedan)</option>
              <option>3–4 Guests (Luxury SUV)</option>
              <option>5–8 Guests (Toyota KDH Van)</option>
              <option>VIP Executive Lounge</option>
            </select>
          </div>
        </div>

        <div className="lg:col-span-2 flex items-end">
          <button
            type="submit"
            className="flex h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-primary-container px-4 text-sm font-bold text-white shadow-cta-blue hover:bg-tertiary transition-all"
          >
            <Search className="h-4 w-4" />
            <span>{activeTab === 'custom' ? 'Build Route' : 'Explore & Quote'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
