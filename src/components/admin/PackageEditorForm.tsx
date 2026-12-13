'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Save, ArrowLeft } from 'lucide-react';
import type { TourPackage } from '@/types';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useToast } from '@/context/ToastContext';
import { FormField, inputBaseClasses } from '@/components/ui/FormField';
import { ImageUploader } from './ImageUploader';
import { ItineraryEditor } from './ItineraryEditor';
import { IMAGES } from '@/data/images';
import { slugify } from '@/lib/utils';

export function PackageEditorForm({ existingPackage }: { existingPackage?: TourPackage }) {
  const router = useRouter();
  const { saveTourPackage } = useAdminStore();
  const { showToast } = useToast();

  const [title, setTitle] = useState(existingPackage?.title || '');
  const [slug, setSlug] = useState(existingPackage?.slug || '');
  const [theme, setTheme] = useState(
    existingPackage?.theme || 'Heritage, Highlands & Coast'
  );
  const [durationDays, setDurationDays] = useState(existingPackage?.durationDays ?? 5);
  const [startingPriceUsd, setStartingPriceUsd] = useState(
    existingPackage?.startingPriceUsd ?? 580
  );
  const [totalDistanceKm, setTotalDistanceKm] = useState(
    existingPackage?.totalDistanceKm ?? 540
  );
  const [routeStopsText, setRouteStopsText] = useState(
    existingPackage?.routeStops.join(', ') || 'BIA Colombo, Sigiriya, Kandy, Nuwara Eliya, Ella'
  );
  const [subtitle, setSubtitle] = useState(existingPackage?.subtitle || '');
  const [overview, setOverview] = useState(existingPackage?.overview || '');
  const [coverImage, setCoverImage] = useState(
    existingPackage?.coverImage || IMAGES.sigiriyaSunrise
  );
  const [gallery, setGallery] = useState<string[]>(
    existingPackage?.gallery || [IMAGES.sigiriyaSunrise, IMAGES.ellaNineArch]
  );
  const [days, setDays] = useState(
    existingPackage?.days || [
      {
        day: 1,
        title: 'Arrival & Cultural Triangle Transfer',
        location: 'Sigiriya',
        route: 'BIA Airport → Sigiriya',
        distance: '148 km · ~3 hrs',
        overnight: 'Sigiriya',
        description: 'VIP airport reception and private chauffeur drive to your sanctuary.',
      },
    ]
  );
  const [boutiqueHotels, setBoutiqueHotels] = useState(
    existingPackage?.accommodationTiers[1]?.sampleProperties ||
      'Aliya Resort, Cinnamon Citadel, The Grand Hotel'
  );
  const [luxuryHotels, setLuxuryHotels] = useState(
    existingPackage?.accommodationTiers[2]?.sampleProperties ||
      'Water Garden Sigiriya, Heritance Tea Factory, Amangalla'
  );
  const [customizable, setCustomizable] = useState(existingPackage?.customizable ?? true);
  const [published, setPublished] = useState(existingPackage?.published ?? true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      showToast('Package title required', 'Please enter a package title.', 'warning');
      return;
    }

    const saved: TourPackage = {
      id: existingPackage?.id || `pkg-${Date.now()}`,
      slug: slug.trim() || slugify(title),
      title: title.trim(),
      subtitle: subtitle.trim() || 'Curated multi-day luxury chauffeur journey.',
      durationDays,
      durationNights: Math.max(1, durationDays - 1),
      theme,
      startingPriceUsd,
      rating: existingPackage?.rating ?? 4.9,
      reviewCount: existingPackage?.reviewCount ?? 42,
      coverImage,
      gallery,
      overview: overview.trim() || subtitle.trim(),
      routeStops: routeStopsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      totalDistanceKm,
      avgDailyDrive: existingPackage?.avgDailyDrive || '2.5 – 3.5 hrs',
      days,
      accommodationTiers: [
        {
          id: 'tier-vehicle',
          label: 'Chauffeur & Vehicle Only',
          description: 'Dedicated private luxury vehicle and SLTDA chauffeur.',
          sampleProperties: 'Custom self-booked properties',
          priceSupplementUsd: 0,
        },
        {
          id: 'tier-boutique',
          label: '4-Star Boutique & Heritage',
          badge: 'Most Popular',
          description: 'Hand-picked boutique retreats with daily breakfast.',
          sampleProperties: boutiqueHotels,
          priceSupplementUsd: Math.round(durationDays * 90),
        },
        {
          id: 'tier-luxury',
          label: '5-Star Luxury & Signature',
          badge: 'VIP Platinum',
          description: 'Flagship luxury villas and heritage bungalows.',
          sampleProperties: luxuryHotels,
          priceSupplementUsd: Math.round(durationDays * 210),
        },
      ],
      inclusions: existingPackage?.inclusions || [
        `Private air-conditioned executive vehicle for all ${durationDays} days`,
        'SLTDA-certified English-speaking chauffeur-guide',
        'All expressways, fuel, parking & driver lodgings',
      ],
      exclusions: existingPackage?.exclusions || [
        'Monument & safari entrance fees unless quoted',
        'International airfare & Sri Lanka ETA visa',
      ],
      optionalUpgrades: existingPackage?.optionalUpgrades || [],
      travelerAdvice: existingPackage?.travelerAdvice || [],
      faqs: existingPackage?.faqs || [],
      customizable,
      published,
      featured: true,
    };

    saveTourPackage(saved);
    showToast(
      existingPackage ? 'Tour Package Updated' : 'Tour Package Created',
      `${saved.title} saved with ${days.length} itinerary days.`,
      'success'
    );
    router.push('/admin/tour-packages');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/admin/tour-packages"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Tour Packages</span>
          </Link>
          <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-tertiary">
            {existingPackage ? `Edit: ${existingPackage.title}` : 'Create Multi-Day Tour Package'}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-xs font-bold text-tertiary card-surface cursor-pointer">
            <input
              type="checkbox"
              checked={customizable}
              onChange={(e) => setCustomizable(e.target.checked)}
              className="rounded text-primary"
            />
            <span>Allow Customization</span>
          </label>
          <label className="inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-xs font-bold text-tertiary card-surface cursor-pointer">
            <input
              type="checkbox"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
              className="rounded text-primary"
            />
            <span>Published</span>
          </label>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-5 py-2.5 text-xs font-bold text-white hover:bg-tertiary shadow-cta-blue"
          >
            <Save className="h-4 w-4" />
            <span>{existingPackage ? 'Save Package' : 'Create Package'}</span>
          </button>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-6 card-surface space-y-4">
        <h2 className="font-serif text-lg font-semibold text-tertiary">Package Blueprint</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label="Package Title" required>
            <input
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (!existingPackage) setSlug(slugify(e.target.value));
              }}
              placeholder="e.g. 05 Days – Cultural & Hill Country"
              className={inputBaseClasses}
            />
          </FormField>
          <FormField label="URL Slug">
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className={inputBaseClasses}
            />
          </FormField>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
          <FormField label="Duration (Days)">
            <input
              type="number"
              min={2}
              value={durationDays}
              onChange={(e) => setDurationDays(Number(e.target.value) || 2)}
              className={inputBaseClasses}
            />
          </FormField>
          <FormField label="Starting Price (USD)">
            <input
              type="number"
              min={0}
              value={startingPriceUsd}
              onChange={(e) => setStartingPriceUsd(Number(e.target.value) || 0)}
              className={inputBaseClasses}
            />
          </FormField>
          <FormField label="Total Distance (km)">
            <input
              type="number"
              min={0}
              value={totalDistanceKm}
              onChange={(e) => setTotalDistanceKm(Number(e.target.value) || 0)}
              className={inputBaseClasses}
            />
          </FormField>
          <FormField label="Package Theme">
            <input
              type="text"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className={inputBaseClasses}
            />
          </FormField>
        </div>

        <FormField label="Destinations Route (comma separated)">
          <input
            type="text"
            value={routeStopsText}
            onChange={(e) => setRouteStopsText(e.target.value)}
            className={inputBaseClasses}
          />
        </FormField>

        <FormField label="Card Summary">
          <textarea
            rows={2}
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            className={inputBaseClasses}
          />
        </FormField>

        <FormField label="Editorial Overview">
          <textarea
            rows={3}
            value={overview}
            onChange={(e) => setOverview(e.target.value)}
            className={inputBaseClasses}
          />
        </FormField>
      </div>

      <div className="rounded-2xl bg-white p-6 card-surface space-y-4">
        <h2 className="font-serif text-lg font-semibold text-tertiary">
          Accommodation Collection Details
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label="4-Star Boutique Sample Properties">
            <input
              type="text"
              value={boutiqueHotels}
              onChange={(e) => setBoutiqueHotels(e.target.value)}
              className={inputBaseClasses}
            />
          </FormField>
          <FormField label="5-Star Luxury Sample Properties">
            <input
              type="text"
              value={luxuryHotels}
              onChange={(e) => setLuxuryHotels(e.target.value)}
              className={inputBaseClasses}
            />
          </FormField>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-6 card-surface space-y-4">
        <h2 className="font-serif text-lg font-semibold text-tertiary">
          Package Imagery &amp; Gallery
        </h2>
        <ImageUploader
          coverImage={coverImage}
          gallery={gallery}
          onCoverChange={setCoverImage}
          onGalleryChange={setGallery}
        />
      </div>

      <div className="rounded-2xl bg-white p-6 card-surface space-y-4">
        <h2 className="font-serif text-lg font-semibold text-tertiary">
          Day-by-Day Itinerary Builder
        </h2>
        <ItineraryEditor days={days} onChange={setDays} mode="package" />
      </div>
    </form>
  );
}
