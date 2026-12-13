'use client';

import React from 'react';
import Link from 'next/link';
import { Star, MapPin, ArrowRight, Sparkles } from 'lucide-react';
import type { TourPackage } from '@/types';
import { SafeImage } from '@/components/ui/SafeImage';
import { useCurrency } from '@/context/CurrencyContext';

export function PackageCard({ pkg }: { pkg: TourPackage }) {
  const { formatPrice } = useCurrency();

  return (
    <article className="group grid grid-cols-1 overflow-hidden rounded-2xl card-surface card-hover lg:grid-cols-12">
      <div className="relative aspect-[16/10] lg:aspect-auto lg:col-span-5 overflow-hidden">
        <SafeImage
          src={pkg.coverImage}
          alt={pkg.title}
          fallbackTitle={pkg.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-tertiary/75 via-transparent to-transparent" />
        <span className="absolute top-4 left-4 rounded-full bg-tertiary/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-champagne border border-champagne/40">
          {pkg.durationDays} Days / {pkg.durationNights} Nights
        </span>
        <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-tertiary shadow-sm">
          <MapPin className="h-3.5 w-3.5 text-secondary" />
          {pkg.routeStops.slice(0, 3).join(' · ')}
        </span>
      </div>

      <div className="flex flex-col justify-between p-6 lg:col-span-7 lg:p-8">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-1.5 text-xs text-on-surface-variant">
              <Star className="h-4 w-4 fill-champagne text-champagne" />
              <span className="font-bold text-tertiary">{pkg.rating.toFixed(1)}</span>
              <span>({pkg.reviewCount} verified trips)</span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-secondary-fixed px-2.5 py-0.5 text-[11px] font-bold text-on-secondary-fixed">
              <Sparkles className="h-3 w-3" />
              {pkg.theme}
            </span>
          </div>

          <h3 className="font-serif text-2xl font-semibold text-tertiary group-hover:text-primary transition-colors">
            <Link href={`/tour-packages/${pkg.slug}`}>{pkg.title}</Link>
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-on-surface-variant">
            {pkg.subtitle}
          </p>

          <div className="mt-4 rounded-xl bg-soft-grey p-3.5">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-outline mb-1.5">
              Curated Route Circuit
            </span>
            <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-tertiary">
              {pkg.routeStops.map((stop, i) => (
                <React.Fragment key={`${stop}-${i}`}>
                  {i > 0 && <span className="text-secondary">→</span>}
                  <span>{stop}</span>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-outline-variant/40 pt-4">
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-wider text-outline">
              Private Chauffeur Package From
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-primary tabular-nums">
                {formatPrice(pkg.startingPriceUsd)}
              </span>
              <span className="text-xs text-on-surface-variant">per vehicle / customizable</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {pkg.customizable && (
              <Link
                href={`/customize-tour?base=${pkg.slug}`}
                className="rounded-lg border border-outline-variant px-4 py-2.5 text-xs font-bold text-tertiary hover:border-primary-container hover:bg-surface-container-low transition-colors"
              >
                Customize
              </Link>
            )}
            <Link
              href={`/tour-packages/${pkg.slug}`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary-container px-5 py-2.5 text-xs font-bold text-white shadow-cta-blue hover:bg-tertiary transition-colors"
            >
              <span>Explore Itinerary</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
