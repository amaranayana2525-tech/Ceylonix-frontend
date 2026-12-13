'use client';

import React from 'react';
import Link from 'next/link';
import { Clock, Star, ArrowRight, ShieldCheck } from 'lucide-react';
import type { DayTour } from '@/types';
import { SafeImage } from '@/components/ui/SafeImage';
import { useCurrency } from '@/context/CurrencyContext';

export function TourCard({ tour }: { tour: DayTour }) {
  const { formatPrice } = useCurrency();

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl card-surface card-hover">
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <SafeImage
          src={tour.coverImage}
          alt={tour.title}
          fallbackTitle={tour.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-tertiary/70 via-transparent to-transparent" />
        <span className="absolute top-3 left-3 rounded-full bg-tertiary/85 backdrop-blur-md px-3 py-1 text-[11px] font-bold tracking-wide text-champagne border border-champagne/30">
          {tour.category}
        </span>
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-tertiary shadow-sm">
          <Clock className="h-3 w-3 text-secondary" />
          {tour.duration}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant mb-2">
            <Star className="h-3.5 w-3.5 fill-champagne text-champagne" />
            <span className="text-tertiary font-bold">{tour.rating.toFixed(1)}</span>
            <span>({tour.reviewCount} reviews)</span>
          </div>

          <h3 className="font-serif text-xl font-semibold text-tertiary leading-snug group-hover:text-primary transition-colors">
            <Link href={`/day-tours/${tour.slug}`}>{tour.title}</Link>
          </h3>

          <p className="mt-2 text-sm text-on-surface-variant line-clamp-2 leading-relaxed">
            {tour.subtitle}
          </p>

          <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-secondary">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            <span>Private vehicle &amp; English chauffeur</span>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-outline-variant/40 pt-4">
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-wider text-outline">
              Private Car From
            </span>
            <span className="text-xl font-bold text-primary tabular-nums">
              {formatPrice(tour.priceUsd)}
            </span>
          </div>

          <Link
            href={`/day-tours/${tour.slug}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary-container px-4 py-2 text-xs font-bold text-white hover:bg-tertiary transition-colors"
          >
            <span>View Tour</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
