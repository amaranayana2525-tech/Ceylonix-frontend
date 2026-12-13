'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Plus, Edit, Trash2, Eye, EyeOff, ExternalLink } from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useCurrency } from '@/context/CurrencyContext';
import { useToast } from '@/context/ToastContext';
import { SearchFilter } from '@/components/admin/SearchFilter';
import { SafeImage } from '@/components/ui/SafeImage';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ConfirmationDialog } from '@/components/ui/ConfirmationDialog';

export default function AdminDayToursPage() {
  const { dayTours, toggleDayTourPublished, deleteDayTour } = useAdminStore();
  const { formatPrice } = useCurrency();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = dayTours.filter((t) => {
    const matchesCat = catFilter === 'all' || t.category === catFilter;
    const matchesQ =
      !search.trim() ||
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.routeSummary.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesQ;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-tertiary">
            Day Tours Management
          </h1>
          <p className="text-sm text-on-surface-variant">
            Manage excursion itineraries, vehicle tier rates, galleries, and live publication status.
          </p>
        </div>

        <Link
          href="/admin/day-tours/create"
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-white hover:bg-tertiary shadow-cta-blue"
        >
          <Plus className="h-4 w-4" />
          <span>Add Day Tour</span>
        </Link>
      </div>

      <SearchFilter
        search={search}
        onSearchChange={setSearch}
        placeholder="Search day tours..."
        filters={[
          {
            label: 'Category',
            value: catFilter,
            onChange: setCatFilter,
            options: [
              { label: 'All Categories', value: 'all' },
              { label: 'Cultural & Heritage', value: 'Cultural & Heritage' },
              { label: 'Coastal & Fort', value: 'Coastal & Fort' },
              { label: 'City & Architecture', value: 'City & Architecture' },
              { label: 'Wildlife Safari', value: 'Wildlife Safari' },
            ],
          },
        ]}
        onReset={() => {
          setSearch('');
          setCatFilter('all');
        }}
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((tour) => (
          <div key={tour.id} className="overflow-hidden rounded-2xl bg-white card-surface flex flex-col justify-between">
            <div>
              <div className="relative aspect-[16/9] overflow-hidden">
                <SafeImage
                  src={tour.coverImage}
                  alt={tour.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <StatusBadge status={tour.published ? 'active' : 'draft'} />
                </div>
              </div>

              <div className="p-5 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-secondary">
                  {tour.category} · {tour.duration}
                </span>
                <h2 className="font-serif text-xl font-semibold text-tertiary">{tour.title}</h2>
                <p className="text-xs text-on-surface-variant line-clamp-2">{tour.subtitle}</p>
                <p className="text-sm font-bold text-primary tabular-nums pt-1">
                  Starting {formatPrice(tour.priceUsd)}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-soft-grey px-5 py-3 bg-surface">
              <div className="flex items-center gap-1.5">
                <Link
                  href={`/admin/day-tours/${tour.id}/edit`}
                  className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-xs font-bold text-white"
                >
                  <Edit className="h-3.5 w-3.5" />
                  <span>Edit</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    toggleDayTourPublished(tour.id);
                    showToast(
                      tour.published ? 'Tour Unpublished' : 'Tour Published',
                      tour.title,
                      'info'
                    );
                  }}
                  title={tour.published ? 'Unpublish' : 'Publish'}
                  className="rounded-lg border border-outline-variant bg-white p-1.5 text-tertiary hover:bg-surface-container-low"
                >
                  {tour.published ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteId(tour.id)}
                  title="Delete Tour"
                  className="rounded-lg border border-outline-variant bg-white p-1.5 text-error hover:bg-error-container/40"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <Link
                href={`/day-tours/${tour.slug}`}
                className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
              >
                <span>Live</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      <ConfirmationDialog
        open={Boolean(deleteId)}
        onClose={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) {
            deleteDayTour(deleteId);
            showToast('Day Tour Removed', 'Tour deleted from catalog.', 'info');
          }
        }}
        title="Delete Day Tour?"
        message="This removes the day tour from both the public website and admin catalog."
        confirmLabel="Delete Tour"
        destructive
      />
    </div>
  );
}
