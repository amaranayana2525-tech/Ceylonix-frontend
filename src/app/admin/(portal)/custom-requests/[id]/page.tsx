'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import { ArrowLeft, FileText, MapPin, Plus, Trash2, Save } from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useToast } from '@/context/ToastContext';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { inputBaseClasses } from '@/components/ui/FormField';
import type { CustomRequestStatus } from '@/types';

export default function AdminCustomRequestDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { customRequests, updateCustomRequest, updateCustomRequestStatus } = useAdminStore();
  const { showToast } = useToast();

  const request = customRequests.find((r) => r.id.toLowerCase() === id.toLowerCase());

  const [notes, setNotes] = useState(request?.internalNotes || '');
  const [itinerary, setItinerary] = useState(request?.draftItinerary || []);

  if (!request) {
    return (
      <div className="rounded-2xl bg-white p-10 card-surface text-center space-y-4">
        <h1 className="font-serif text-2xl font-semibold text-tertiary">
          Custom Request Not Found
        </h1>
        <Link
          href="/admin/custom-requests"
          className="inline-flex rounded-lg bg-primary px-5 py-2.5 text-xs font-bold text-white"
        >
          Back to Custom Requests
        </Link>
      </div>
    );
  }

  const handleSavePlan = () => {
    updateCustomRequest(request.id, {
      internalNotes: notes,
      draftItinerary: itinerary,
    });
    showToast('Itinerary Plan Saved', `${request.reference} updated.`, 'success');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/admin/custom-requests"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Custom Requests</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={request.status}
            onChange={(e) => {
              const s = e.target.value as CustomRequestStatus;
              updateCustomRequestStatus(request.id, s);
              showToast('Status Updated', `${request.reference} → ${s}`, 'info');
            }}
            className="rounded-lg border border-outline-variant bg-white px-3 py-2 text-xs font-bold text-tertiary"
          >
            <option value="new">New</option>
            <option value="planning">Planning</option>
            <option value="quoted">Quoted</option>
            <option value="converted">Converted</option>
            <option value="archived">Archived</option>
          </select>

          <button
            type="button"
            onClick={handleSavePlan}
            className="inline-flex items-center gap-1.5 rounded-lg border border-outline-variant bg-white px-4 py-2 text-xs font-bold text-tertiary hover:bg-surface-container-low"
          >
            <Save className="h-3.5 w-3.5" />
            <span>Save Plan</span>
          </button>

          <Link
            href={`/admin/quotations/create?fromRequest=${request.id}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-secondary px-4 py-2 text-xs font-bold text-white hover:bg-secondary-dark"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Create Quotation</span>
          </Link>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-6 card-surface flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="rounded-md bg-tertiary px-2.5 py-0.5 text-xs font-bold text-champagne">
              {request.reference}
            </span>
            <StatusBadge status={request.status} />
          </div>
          <h1 className="font-serif text-3xl font-semibold text-tertiary">
            {request.customerName}
          </h1>
          <p className="text-xs text-on-surface-variant">
            {request.country} · {request.customerEmail} · {request.customerPhone}
          </p>
        </div>

        <div className="rounded-xl bg-soft-grey p-4 text-xs space-y-1">
          <span className="block text-[10px] font-bold uppercase text-outline">Budget Target</span>
          <p className="text-base font-bold text-primary">{request.budgetEstimate}</p>
          <p className="text-on-surface-variant">
            {request.arrivalDate} → {request.departureDate}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl bg-white p-6 card-surface space-y-4">
            <h2 className="font-serif text-xl font-semibold text-tertiary">
              Travel Preferences &amp; Selections
            </h2>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-[10px] font-bold uppercase text-outline">Pickup Hub</dt>
                <dd className="font-semibold text-tertiary">{request.pickupHub}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase text-outline">Party Size</dt>
                <dd className="font-semibold text-tertiary">
                  {request.adults} Adults, {request.children} Children
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase text-outline">Vehicle Tier</dt>
                <dd className="font-semibold text-tertiary">{request.vehicleTier}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase text-outline">Accommodation</dt>
                <dd className="font-semibold text-tertiary">{request.accommodationTier}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase text-outline">Travel Pace</dt>
                <dd className="font-semibold text-tertiary">{request.travelPace}</dd>
              </div>
            </dl>

            <div>
              <span className="block text-[10px] font-bold uppercase text-outline mb-1.5">
                Selected Destinations
              </span>
              <div className="flex flex-wrap gap-1.5">
                {request.destinations.map((d) => (
                  <span
                    key={d}
                    className="inline-flex items-center gap-1 rounded-full bg-primary-fixed/50 px-3 py-1 text-xs font-bold text-primary"
                  >
                    <MapPin className="h-3 w-3" />
                    {d}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-[10px] font-bold uppercase text-outline mb-1.5">
                Guest Interests
              </span>
              <div className="flex flex-wrap gap-1.5">
                {request.interests.map((i) => (
                  <span
                    key={i}
                    className="rounded-full bg-soft-grey px-3 py-1 text-xs font-semibold text-tertiary"
                  >
                    {i}
                  </span>
                ))}
              </div>
            </div>

            {request.specialRequests && (
              <div className="rounded-xl bg-secondary-fixed/50 p-3.5 text-xs text-on-secondary-fixed">
                <strong>Guest Notes:</strong> {request.specialRequests}
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-white p-6 card-surface space-y-3">
            <h3 className="font-serif text-lg font-semibold text-tertiary">
              Internal Travel Designer Notes
            </h3>
            <textarea
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Internal notes on boutique hotels, train availability, or chauffeur selection..."
              className={inputBaseClasses}
            />
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl bg-white p-6 card-surface space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-serif text-xl font-semibold text-tertiary">
                Draft Itinerary Planning Interface
              </h2>
              <p className="text-xs text-on-surface-variant">
                Outline day-by-day movement before generating the guest quotation.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setItinerary((prev) => [
                  ...prev,
                  { day: prev.length + 1, location: 'Next Destination', activity: '' },
                ])
              }
              className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-2 text-xs font-bold text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Day</span>
            </button>
          </div>

          <div className="space-y-3">
            {itinerary.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-outline-variant/60 bg-surface p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-primary px-2.5 py-0.5 text-xs font-bold text-white">
                    Day {String(idx + 1).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setItinerary((prev) =>
                        prev
                          .filter((_, i) => i !== idx)
                          .map((x, i) => ({ ...x, day: i + 1 }))
                      )
                    }
                    className="p-1 text-error hover:bg-error-container/40 rounded"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <input
                  type="text"
                  value={item.location}
                  onChange={(e) =>
                    setItinerary((prev) =>
                      prev.map((x, i) => (i === idx ? { ...x, location: e.target.value } : x))
                    )
                  }
                  placeholder="Location / Route"
                  className={inputBaseClasses}
                />
                <input
                  type="text"
                  value={item.activity}
                  onChange={(e) =>
                    setItinerary((prev) =>
                      prev.map((x, i) => (i === idx ? { ...x, activity: e.target.value } : x))
                    )
                  }
                  placeholder="Planned experiences & hotel stay"
                  className={inputBaseClasses}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
