import React from 'react';
import type { Metadata } from 'next';
import { ShieldCheck, Car, Sparkles, Clock } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { CustomTourWizard } from '@/components/public/CustomTourWizard';

export const metadata: Metadata = {
  title: 'Customize Your Sri Lanka Tour',
  description:
    'Design a tailor-made private Sri Lanka chauffeur itinerary in 6 guided steps with Ceylonix Drive.',
};

export default async function CustomizeTourPage({
  searchParams,
}: {
  searchParams: Promise<{ pickup?: string; date?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10 space-y-8">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Customize Your Tour' }]} />

      <div className="space-y-4">
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">
          Tailor-Made Expeditions · Private Chauffeur Specialist
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-tertiary leading-tight">
          Your Sri Lanka Journey,{' '}
          <span className="italic font-normal text-secondary">Designed Around You</span>
        </h1>
        <p className="max-w-3xl text-sm sm:text-base text-on-surface-variant leading-relaxed">
          Choose your dates, island regions, travel interests, and preferred vehicle tier. Our Colombo travel designers craft a bespoke itinerary and fixed quote within 3 hours.
        </p>

        <div className="flex flex-wrap gap-3 rounded-xl bg-white p-3.5 card-surface text-xs font-semibold text-tertiary">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-secondary" />
            SLTDA Accredited Operator
          </span>
          <span className="text-outline-variant">•</span>
          <span className="inline-flex items-center gap-1.5">
            <Car className="h-4 w-4 text-primary" />
            100% Private Chauffeured Fleet
          </span>
          <span className="text-outline-variant">•</span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-secondary" />
            Proposal Within 3 Hours
          </span>
          <span className="text-outline-variant">•</span>
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-primary" />
            Zero-Commitment Quote
          </span>
        </div>
      </div>

      <CustomTourWizard initialPickup={params.pickup} initialDate={params.date} />
    </div>
  );
}
