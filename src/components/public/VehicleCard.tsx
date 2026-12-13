'use client';

import React from 'react';
import { Users, Briefcase, CheckCircle2 } from 'lucide-react';
import type { Vehicle } from '@/types';
import { SafeImage } from '@/components/ui/SafeImage';
import { useCurrency } from '@/context/CurrencyContext';

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const { formatPrice } = useCurrency();

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl card-surface card-hover">
      <div className="relative aspect-[16/10] overflow-hidden">
        <SafeImage
          src={vehicle.image}
          alt={vehicle.name}
          fallbackTitle={vehicle.name}
          className="h-full w-full object-cover"
        />
        <span className="absolute top-3 left-3 rounded-full bg-tertiary/90 px-3 py-1 text-[11px] font-bold text-champagne border border-champagne/30">
          {vehicle.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="font-serif text-lg font-semibold text-tertiary">{vehicle.name}</h3>
          <p className="text-xs text-on-surface-variant">{vehicle.model}</p>

          <div className="mt-3 flex items-center gap-4 text-xs font-semibold text-tertiary">
            <span className="inline-flex items-center gap-1">
              <Users className="h-3.5 w-3.5 text-secondary" />
              Up to {vehicle.passengers} Pax
            </span>
            <span className="inline-flex items-center gap-1">
              <Briefcase className="h-3.5 w-3.5 text-secondary" />
              {vehicle.luggage} Bags
            </span>
          </div>

          <ul className="mt-3 space-y-1">
            {vehicle.amenities.slice(0, 3).map((item) => (
              <li key={item} className="flex items-center gap-1.5 text-xs text-on-surface-variant">
                <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-outline-variant/40 pt-3">
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-wider text-outline">
              Daily Chauffeur Rate
            </span>
            <span className="text-base font-bold text-primary tabular-nums">
              {formatPrice(vehicle.dailyRateUsd)} / day
            </span>
          </div>
          <span className="text-xs font-semibold text-secondary">Tolls &amp; Fuel Incl.</span>
        </div>
      </div>
    </article>
  );
}
