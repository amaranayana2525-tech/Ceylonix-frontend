import React from 'react';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import type { Destination } from '@/types';
import { SafeImage } from '@/components/ui/SafeImage';

export function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <Link
      href={`/destinations/${destination.slug}`}
      className="group relative block aspect-[16/10] overflow-hidden rounded-2xl card-surface card-hover"
    >
      <SafeImage
        src={destination.heroImage}
        alt={destination.name}
        fallbackTitle={destination.name}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-tertiary/90 via-tertiary/30 to-transparent" />

      <div className="absolute top-3 left-3">
        <span className="inline-flex items-center gap-1 rounded-full bg-tertiary/80 backdrop-blur-md px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-champagne border border-champagne/30">
          <MapPin className="h-3 w-3" />
          {destination.region}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <h3 className="font-serif text-xl font-semibold leading-tight group-hover:text-champagne transition-colors">
          {destination.name}
        </h3>
        <p className="mt-1 text-xs text-primary-fixed line-clamp-2">
          {destination.shortDescription}
        </p>
        <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-champagne">
          <span>Explore Guide</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
