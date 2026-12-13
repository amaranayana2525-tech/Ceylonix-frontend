'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Plus, Edit, Trash2, Eye, EyeOff, SlidersHorizontal, ExternalLink } from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useCurrency } from '@/context/CurrencyContext';
import { useToast } from '@/context/ToastContext';
import { SearchFilter } from '@/components/admin/SearchFilter';
import { SafeImage } from '@/components/ui/SafeImage';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ConfirmationDialog } from '@/components/ui/ConfirmationDialog';

export default function AdminTourPackagesPage() {
  const {
    tourPackages,
    togglePackagePublished,
    togglePackageCustomizable,
    deleteTourPackage,
  } = useAdminStore();
  const { formatPrice } = useCurrency();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = tourPackages.filter(
    (p) =>
      !search.trim() ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.routeStops.some((s) => s.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-tertiary">
            Tour Packages Management
          </h1>
          <p className="text-sm text-on-surface-variant">
            Manage multi-day Sri Lanka itineraries, day-by-day schedules, accommodation tiers, and customizer flags.
          </p>
        </div>

        <Link
          href="/admin/tour-packages/create"
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-white hover:bg-tertiary shadow-cta-blue"
        >
          <Plus className="h-4 w-4" />
          <span>Create Tour Package</span>
        </Link>
      </div>

      <SearchFilter
        search={search}
        onSearchChange={setSearch}
        placeholder="Search package title or destination stop..."
        onReset={() => setSearch('')}
      />

      <div className="space-y-4">
        {filtered.map((pkg) => (
          <div
            key={pkg.id}
            className="rounded-2xl bg-white card-surface overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-3 relative aspect-[16/10] lg:aspect-auto">
              <SafeImage
                src={pkg.coverImage}
                alt={pkg.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="lg:col-span-9 p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <StatusBadge status={pkg.published ? 'active' : 'draft'} />
                    <span className="rounded-full bg-secondary-fixed px-2.5 py-0.5 text-[10px] font-bold text-on-secondary-fixed">
                      {pkg.durationDays} Days / {pkg.durationNights} Nights
                    </span>
                    {pkg.customizable && (
                      <span className="rounded-full bg-primary-fixed/60 px-2.5 py-0.5 text-[10px] font-bold text-primary">
                        Customizable Enabled
                      </span>
                    )}
                  </div>
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-tertiary">
                    {pkg.title}
                  </h2>
                  <p className="mt-1 text-xs text-on-surface-variant">
                    Route: {pkg.routeStops.join(' → ')}
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-bold uppercase text-outline">Starting From</span>
                  <p className="text-xl font-bold text-primary tabular-nums">
                    {formatPrice(pkg.startingPriceUsd)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-soft-grey pt-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={`/admin/tour-packages/${pkg.id}/edit`}
                    className="inline-flex items-center gap-1 rounded-lg bg-primary px-3.5 py-1.5 text-xs font-bold text-white"
                  >
                    <Edit className="h-3.5 w-3.5" />
                    <span>Edit Itinerary ({pkg.days.length} Days)</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      togglePackageCustomizable(pkg.id);
                      showToast('Customization Flag Updated', pkg.title, 'info');
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-outline-variant bg-white px-3 py-1.5 text-xs font-bold text-tertiary hover:bg-surface-container-low"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    <span>{pkg.customizable ? 'Disable Custom' : 'Enable Custom'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => togglePackagePublished(pkg.id)}
                    className="rounded-lg border border-outline-variant bg-white p-1.5 text-tertiary hover:bg-surface-container-low"
                    title={pkg.published ? 'Unpublish' : 'Publish'}
                  >
                    {pkg.published ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteId(pkg.id)}
                    className="rounded-lg border border-outline-variant bg-white p-1.5 text-error hover:bg-error-container/40"
                    title="Delete Package"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <Link
                  href={`/tour-packages/${pkg.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                >
                  <span>View Live Page</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ConfirmationDialog
        open={Boolean(deleteId)}
        onClose={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) {
            deleteTourPackage(deleteId);
            showToast('Package Deleted', 'Removed from tour packages catalog.', 'info');
          }
        }}
        title="Delete Tour Package?"
        message="This will remove the package from the catalog."
        confirmLabel="Delete Package"
        destructive
      />
    </div>
  );
}
