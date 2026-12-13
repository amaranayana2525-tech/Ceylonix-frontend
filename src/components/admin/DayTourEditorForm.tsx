'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Save, ArrowLeft, Plus, Trash2 } from 'lucide-react';
import Link from 'next/link';
import type { DayTour } from '@/types';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useToast } from '@/context/ToastContext';
import { FormField, inputBaseClasses } from '@/components/ui/FormField';
import { ImageUploader } from './ImageUploader';
import { ItineraryEditor } from './ItineraryEditor';
import { IMAGES } from '@/data/images';
import { slugify } from '@/lib/utils';

export function DayTourEditorForm({ existingTour }: { existingTour?: DayTour }) {
  const router = useRouter();
  const { saveDayTour } = useAdminStore();
  const { showToast } = useToast();

  const [title, setTitle] = useState(existingTour?.title || '');
  const [slug, setSlug] = useState(existingTour?.slug || '');
  const [category, setCategory] = useState<DayTour['category']>(
    existingTour?.category || 'Cultural & Heritage'
  );
  const [duration, setDuration] = useState(existingTour?.duration || '10 – 12 Hours');
  const [priceUsd, setPriceUsd] = useState(existingTour?.priceUsd ?? 85);
  const [mileageKm, setMileageKm] = useState(existingTour?.mileageKm ?? 260);
  const [routeSummary, setRouteSummary] = useState(
    existingTour?.routeSummary || 'Colombo → Destination → Return'
  );
  const [subtitle, setSubtitle] = useState(existingTour?.subtitle || '');
  const [overview, setOverview] = useState(existingTour?.overview || '');
  const [coverImage, setCoverImage] = useState(
    existingTour?.coverImage || IMAGES.sigiriyaAerial
  );
  const [gallery, setGallery] = useState<string[]>(
    existingTour?.gallery || [IMAGES.sigiriyaAerial]
  );
  const [itinerary, setItinerary] = useState(
    existingTour?.itinerary || [
      {
        time: '06:00 AM',
        title: 'Private Chauffeur Pickup',
        location: 'Colombo / Negombo Hotel',
        description: 'Meet your uniformed chauffeur-guide in a climate-controlled vehicle.',
      },
    ]
  );
  const [inclusions, setInclusions] = useState<string[]>(
    existingTour?.inclusions || [
      'Private air-conditioned vehicle & fuel',
      'English-speaking SLTDA chauffeur-guide',
      'All highway expressway tolls & parking',
    ]
  );
  const [exclusions, setExclusions] = useState<string[]>(
    existingTour?.exclusions || [
      'Monument & attraction entrance tickets',
      'Meals & personal refreshments',
    ]
  );
  const [highlights, setHighlights] = useState(
    existingTour?.highlights || [
      {
        title: 'Signature Landmark Visit',
        subtitle: 'Curated Highlight',
        description: 'Private unhurried exploration with flexible photo stops.',
      },
    ]
  );
  const [published, setPublished] = useState(existingTour?.published ?? true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      showToast('Tour title required', 'Please provide a day tour title.', 'warning');
      return;
    }

    const finalSlug = slug.trim() || slugify(title);
    const saved: DayTour = {
      id: existingTour?.id || `dt-${Date.now()}`,
      slug: finalSlug,
      title: title.trim(),
      subtitle: subtitle.trim() || 'Private luxury chauffeur day excursion in Sri Lanka.',
      category,
      duration,
      pickupAreas: existingTour?.pickupAreas || ['Colombo', 'Negombo', 'Katunayake (BIA)'],
      priceUsd,
      rating: existingTour?.rating ?? 4.9,
      reviewCount: existingTour?.reviewCount ?? 48,
      coverImage,
      gallery,
      overview: overview.trim() || subtitle.trim(),
      highlights,
      routeSummary,
      mileageKm,
      driveHours: existingTour?.driveHours || 'Flexible full-day private pace',
      itinerary,
      inclusions: inclusions.filter(Boolean),
      exclusions: exclusions.filter(Boolean),
      addons: existingTour?.addons || [],
      preparationTips: existingTour?.preparationTips || [],
      faqs: existingTour?.faqs || [],
      vehicleRates: existingTour?.vehicleRates || [
        { label: 'Executive Sedan (1–2 Pax)', category: 'Toyota Premio / Axio', priceUsd },
        {
          label: 'Luxury SUV (1–4 Pax)',
          category: 'Toyota Land Cruiser Prado',
          priceUsd: Math.round(priceUsd * 1.5),
        },
        {
          label: 'Premium Van (4–8 Pax)',
          category: 'Toyota KDH High-Roof',
          priceUsd: Math.round(priceUsd * 1.3),
        },
      ],
      published,
      featured: true,
    };

    saveDayTour(saved);
    showToast(
      existingTour ? 'Day Tour Updated' : 'Day Tour Created',
      `${saved.title} saved to catalog.`,
      'success'
    );
    router.push('/admin/day-tours');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/admin/day-tours"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Day Tours</span>
          </Link>
          <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-tertiary">
            {existingTour ? `Edit: ${existingTour.title}` : 'Create New Day Tour'}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <label className="inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-xs font-bold text-tertiary card-surface cursor-pointer">
            <input
              type="checkbox"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
              className="rounded text-primary"
            />
            <span>Published Live</span>
          </label>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-5 py-2.5 text-xs font-bold text-white hover:bg-tertiary shadow-cta-blue"
          >
            <Save className="h-4 w-4" />
            <span>{existingTour ? 'Save Changes' : 'Publish Day Tour'}</span>
          </button>
        </div>
      </div>

      {/* Basic Metadata */}
      <div className="rounded-2xl bg-white p-6 card-surface space-y-4">
        <h2 className="font-serif text-lg font-semibold text-tertiary">Basic Information</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label="Tour Title" required>
            <input
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (!existingTour) setSlug(slugify(e.target.value));
              }}
              placeholder="e.g. Sigiriya & Dambulla Day Tour"
              className={inputBaseClasses}
            />
          </FormField>
          <FormField label="URL Slug">
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="sigiriya-dambulla"
              className={inputBaseClasses}
            />
          </FormField>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
          <FormField label="Category">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as DayTour['category'])}
              className={inputBaseClasses}
            >
              <option>Cultural &amp; Heritage</option>
              <option>Coastal &amp; Fort</option>
              <option>Highland &amp; Tea</option>
              <option>City &amp; Architecture</option>
              <option>Wildlife Safari</option>
            </select>
          </FormField>
          <FormField label="Duration">
            <input
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className={inputBaseClasses}
            />
          </FormField>
          <FormField label="Starting Price (USD)">
            <input
              type="number"
              min={0}
              value={priceUsd}
              onChange={(e) => setPriceUsd(Number(e.target.value) || 0)}
              className={inputBaseClasses}
            />
          </FormField>
          <FormField label="Total Mileage (km)">
            <input
              type="number"
              min={0}
              value={mileageKm}
              onChange={(e) => setMileageKm(Number(e.target.value) || 0)}
              className={inputBaseClasses}
            />
          </FormField>
        </div>

        <FormField label="Route Corridor Summary">
          <input
            type="text"
            value={routeSummary}
            onChange={(e) => setRouteSummary(e.target.value)}
            className={inputBaseClasses}
          />
        </FormField>

        <FormField label="Short Card Subtitle">
          <textarea
            rows={2}
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            className={inputBaseClasses}
          />
        </FormField>

        <FormField label="Detailed Overview">
          <textarea
            rows={3}
            value={overview}
            onChange={(e) => setOverview(e.target.value)}
            className={inputBaseClasses}
          />
        </FormField>
      </div>

      {/* Media & Gallery */}
      <div className="rounded-2xl bg-white p-6 card-surface space-y-4">
        <h2 className="font-serif text-lg font-semibold text-tertiary">
          Cover Photo &amp; Gallery
        </h2>
        <ImageUploader
          coverImage={coverImage}
          gallery={gallery}
          onCoverChange={setCoverImage}
          onGalleryChange={setGallery}
        />
      </div>

      {/* Highlights */}
      <div className="rounded-2xl bg-white p-6 card-surface space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-lg font-semibold text-tertiary">Tour Highlights</h2>
          <button
            type="button"
            onClick={() =>
              setHighlights((prev) => [
                ...prev,
                { title: 'New Highlight', subtitle: 'Curated Experience', description: '' },
              ])
            }
            className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-xs font-bold text-white"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Highlight</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {highlights.map((h, idx) => (
            <div key={idx} className="rounded-xl bg-surface p-4 border border-outline-variant/50 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={h.title}
                  onChange={(e) =>
                    setHighlights((prev) =>
                      prev.map((x, i) => (i === idx ? { ...x, title: e.target.value } : x))
                    )
                  }
                  placeholder="Highlight title"
                  className={inputBaseClasses}
                />
                <button
                  type="button"
                  onClick={() => setHighlights((prev) => prev.filter((_, i) => i !== idx))}
                  className="p-1.5 text-error hover:bg-error-container/40 rounded"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <input
                type="text"
                value={h.subtitle}
                onChange={(e) =>
                  setHighlights((prev) =>
                    prev.map((x, i) => (i === idx ? { ...x, subtitle: e.target.value } : x))
                  )
                }
                placeholder="Tagline"
                className={inputBaseClasses}
              />
              <textarea
                rows={2}
                value={h.description}
                onChange={(e) =>
                  setHighlights((prev) =>
                    prev.map((x, i) => (i === idx ? { ...x, description: e.target.value } : x))
                  )
                }
                placeholder="Description"
                className={inputBaseClasses}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Itinerary */}
      <div className="rounded-2xl bg-white p-6 card-surface space-y-4">
        <h2 className="font-serif text-lg font-semibold text-tertiary">
          Timed Day Itinerary
        </h2>
        <ItineraryEditor days={itinerary} onChange={setItinerary} mode="day-tour" />
      </div>

      {/* Inclusions & Exclusions */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 card-surface space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg font-semibold text-tertiary">Inclusions</h2>
            <button
              type="button"
              onClick={() => setInclusions((p) => [...p, ''])}
              className="text-xs font-bold text-primary hover:underline"
            >
              + Add Row
            </button>
          </div>
          {inclusions.map((inc, idx) => (
            <div key={idx} className="flex gap-2">
              <input
                type="text"
                value={inc}
                onChange={(e) =>
                  setInclusions((p) => p.map((x, i) => (i === idx ? e.target.value : x)))
                }
                className={inputBaseClasses}
              />
              <button
                type="button"
                onClick={() => setInclusions((p) => p.filter((_, i) => i !== idx))}
                className="p-2 text-error"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-white p-6 card-surface space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg font-semibold text-tertiary">Exclusions</h2>
            <button
              type="button"
              onClick={() => setExclusions((p) => [...p, ''])}
              className="text-xs font-bold text-primary hover:underline"
            >
              + Add Row
            </button>
          </div>
          {exclusions.map((exc, idx) => (
            <div key={idx} className="flex gap-2">
              <input
                type="text"
                value={exc}
                onChange={(e) =>
                  setExclusions((p) => p.map((x, i) => (i === idx ? e.target.value : x)))
                }
                className={inputBaseClasses}
              />
              <button
                type="button"
                onClick={() => setExclusions((p) => p.filter((_, i) => i !== idx))}
                className="p-2 text-error"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
