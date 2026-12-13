'use client';

import React from 'react';
import Link from 'next/link';
import { Clock, MapPin, ArrowRight } from 'lucide-react';
import type { AirportTransferRoute } from '@/types';
import { SafeImage } from '@/components/ui/SafeImage';
import { useCurrency } from '@/context/CurrencyContext';

export function TransferCard({ route }: { route: AirportTransferRoute }) {
  const { formatPrice } = useCurrency();
  const sedanRate = route.vehicleRates[0]?.priceUsd ?? 35;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl card-surface card-hover">
      <div className="relative aspect-[16/10] overflow-hidden">
        <SafeImage
          src={route.heroImage}
          alt={route.title}
          fallbackTitle={route.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-tertiary/75 via-transparent to-transparent" />
        <span className="absolute top-3 left-3 rounded-full bg-tertiary/85 px-3 py-1 text-[11px] font-bold text-champagne border border-champagne/30">
          {route.highway}
        </span>
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-tertiary">
          <Clock className="h-3 w-3 text-secondary" />
          {route.travelTime}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-on-surface-variant mb-1">
            <MapPin className="h-3.5 w-3.5 text-secondary shrink-0" />
            <span>{route.distanceKm} km direct corridor</span>
          </div>
          <h3 className="font-serif text-xl font-semibold text-tertiary group-hover:text-primary transition-colors">
            <Link href={`/airport-transfers/${route.slug}`}>{route.title}</Link>
          </h3>
          <p className="mt-2 text-sm text-on-surface-variant line-clamp-2">
            {route.description}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-outline-variant/40 pt-4">
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-wider text-outline">
              Fixed Sedan Rate
            </span>
            <span className="text-xl font-bold text-primary tabular-nums">
              {formatPrice(sedanRate)}
            </span>
          </div>

          <Link
            href={`/airport-transfers/${route.slug}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary-container px-4 py-2 text-xs font-bold text-white hover:bg-tertiary transition-colors"
          >
            <span>Select Vehicle</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
