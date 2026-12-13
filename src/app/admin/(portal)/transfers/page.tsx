'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Plus, Edit, Trash2, ExternalLink } from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useCurrency } from '@/context/CurrencyContext';
import { useToast } from '@/context/ToastContext';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Modal } from '@/components/ui/Modal';
import { ConfirmationDialog } from '@/components/ui/ConfirmationDialog';
import { FormField, inputBaseClasses } from '@/components/ui/FormField';
import { IMAGES } from '@/data/images';
import type { AirportTransferRoute } from '@/types';
import { cn, slugify } from '@/lib/utils';

export default function AdminTransfersPage() {
  const { transferRoutes, bookings, saveTransferRoute, deleteTransferRoute } = useAdminStore();
  const { formatPrice } = useCurrency();
  const { showToast } = useToast();

  const [tab, setTab] = useState<'routes' | 'inquiries'>('routes');
  const [editingRoute, setEditingRoute] = useState<AirportTransferRoute | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [destination, setDestination] = useState('');
  const [distanceKm, setDistanceKm] = useState(45);
  const [travelTime, setTravelTime] = useState('1 Hour');
  const [highway, setHighway] = useState('Southern Expressway (E01)');
  const [sedanUsd, setSedanUsd] = useState(40);
  const [suvUsd, setSuvUsd] = useState(70);
  const [vanUsd, setVanUsd] = useState(58);
  const [vipUsd, setVipUsd] = useState(96);

  const openModalFor = (route?: AirportTransferRoute) => {
    if (route) {
      setEditingRoute(route);
      setTitle(route.title);
      setDestination(route.destination);
      setDistanceKm(route.distanceKm);
      setTravelTime(route.travelTime);
      setHighway(route.highway);
      setSedanUsd(route.vehicleRates[0]?.priceUsd ?? 40);
      setSuvUsd(route.vehicleRates[1]?.priceUsd ?? 70);
      setVanUsd(route.vehicleRates[2]?.priceUsd ?? 58);
      setVipUsd(route.vehicleRates[3]?.priceUsd ?? 96);
    } else {
      setEditingRoute(null);
      setTitle('BIA to Bentota');
      setDestination('Bentota & Ahungalla Resorts');
      setDistanceKm(105);
      setTravelTime('1 Hr 30 Mins');
      setHighway('E03 + E01 Expressway');
      setSedanUsd(65);
      setSuvUsd(110);
      setVanUsd(92);
      setVipUsd(150);
    }
    setModalOpen(true);
  };

  const handleSaveRoute = (e: React.FormEvent) => {
    e.preventDefault();
    const base = editingRoute || transferRoutes[0];
    const nextRoute: AirportTransferRoute = {
      ...base,
      id: editingRoute?.id || `tr-${Date.now()}`,
      slug: editingRoute?.slug || slugify(title),
      title: title.trim(),
      origin: 'Bandaranaike International Airport (BIA / CMB)',
      destination: destination.trim(),
      distanceKm,
      travelTime,
      highway,
      heroImage: editingRoute?.heroImage || IMAGES.biaSunsetMercedes,
      vehicleRates: [
        { ...base.vehicleRates[0], priceUsd: sedanUsd },
        { ...base.vehicleRates[1], priceUsd: suvUsd },
        { ...base.vehicleRates[2], priceUsd: vanUsd },
        { ...base.vehicleRates[3], priceUsd: vipUsd },
      ],
      active: true,
    };
    saveTransferRoute(nextRoute);
    setModalOpen(false);
    showToast('Transfer Route Saved', `${nextRoute.title} pricing updated.`, 'success');
  };

  const transferBookings = bookings.filter((b) => b.serviceType === 'Airport Transfer');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-tertiary">
            Airport Transfers Management
          </h1>
          <p className="text-sm text-on-surface-variant">
            Configure fixed BIA Katunayake transfer corridors, vehicle pricing matrix, and arrival dispatches.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openModalFor()}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-white hover:bg-tertiary shadow-cta-blue"
        >
          <Plus className="h-4 w-4" />
          <span>Add Transfer Route</span>
        </button>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setTab('routes')}
          className={cn(
            'rounded-full px-4 py-2 text-xs font-bold',
            tab === 'routes'
              ? 'bg-primary text-white'
              : 'bg-white border border-outline-variant/60 text-on-surface-variant'
          )}
        >
          Routes &amp; Pricing Matrix ({transferRoutes.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('inquiries')}
          className={cn(
            'rounded-full px-4 py-2 text-xs font-bold',
            tab === 'inquiries'
              ? 'bg-primary text-white'
              : 'bg-white border border-outline-variant/60 text-on-surface-variant'
          )}
        >
          Transfer Inquiries ({transferBookings.length})
        </button>
      </div>

      {tab === 'routes' ? (
        <div className="overflow-hidden rounded-2xl bg-white card-surface">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left border-collapse">
              <thead>
                <tr className="bg-soft-grey border-b border-outline-variant/50 text-[11px] font-bold uppercase tracking-wider text-tertiary/75">
                  <th className="px-4 py-3">Route Corridor</th>
                  <th className="px-4 py-3">Distance / Time</th>
                  <th className="px-4 py-3">Sedan</th>
                  <th className="px-4 py-3">SUV</th>
                  <th className="px-4 py-3">KDH Van</th>
                  <th className="px-4 py-3">VIP</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-soft-grey text-sm">
                {transferRoutes.map((r) => (
                  <tr key={r.id} className="hover:bg-surface-container-low/40">
                    <td className="px-4 py-3.5">
                      <p className="font-bold text-tertiary">{r.title}</p>
                      <p className="text-[11px] text-outline">{r.highway}</p>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-on-surface-variant">
                      {r.distanceKm} km · {r.travelTime}
                    </td>
                    <td className="px-4 py-3.5 font-bold text-primary tabular-nums">
                      {formatPrice(r.vehicleRates[0]?.priceUsd ?? 0)}
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-tertiary tabular-nums">
                      {formatPrice(r.vehicleRates[1]?.priceUsd ?? 0)}
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-tertiary tabular-nums">
                      {formatPrice(r.vehicleRates[2]?.priceUsd ?? 0)}
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-secondary tabular-nums">
                      {formatPrice(r.vehicleRates[3]?.priceUsd ?? 0)}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <Link
                          href={`/airport-transfers/${r.slug}`}
                          className="rounded-lg border border-outline-variant p-1.5 text-primary"
                          title="View Public Route"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => openModalFor(r)}
                          className="rounded-lg border border-outline-variant p-1.5 text-tertiary"
                          title="Edit Rates"
                        >
                          <Edit className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteId(r.id)}
                          className="rounded-lg border border-outline-variant p-1.5 text-error"
                          title="Delete Route"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl bg-white card-surface">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="bg-soft-grey border-b border-outline-variant/50 text-[11px] font-bold uppercase tracking-wider text-tertiary/75">
                  <th className="px-4 py-3">Ref</th>
                  <th className="px-4 py-3">Guest</th>
                  <th className="px-4 py-3">Route &amp; Flight</th>
                  <th className="px-4 py-3">Vehicle</th>
                  <th className="px-4 py-3">Fare</th>
                  <th className="px-4 py-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-soft-grey text-sm">
                {transferBookings.map((b) => (
                  <tr key={b.id}>
                    <td className="px-4 py-3.5">
                      <Link href={`/admin/bookings/${b.id}`} className="font-bold text-primary hover:underline">
                        {b.reference}
                      </Link>
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-tertiary">{b.customerName}</td>
                    <td className="px-4 py-3.5 text-xs text-on-surface-variant">
                      {b.serviceTitle} · {b.flightNumber || b.startDate}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-tertiary">{b.vehicleName}</td>
                    <td className="px-4 py-3.5 font-bold text-primary tabular-nums">
                      {formatPrice(b.estimatedValueUsd)}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <StatusBadge status={b.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingRoute ? `Edit ${editingRoute.title}` : 'Add Airport Transfer Route'}
      >
        <form onSubmit={handleSaveRoute} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormField label="Route Title" required>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="Destination Area" required>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className={inputBaseClasses}
              />
            </FormField>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <FormField label="Distance (km)">
              <input
                type="number"
                value={distanceKm}
                onChange={(e) => setDistanceKm(Number(e.target.value) || 0)}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="Travel Time">
              <input
                type="text"
                value={travelTime}
                onChange={(e) => setTravelTime(e.target.value)}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="Highway">
              <input
                type="text"
                value={highway}
                onChange={(e) => setHighway(e.target.value)}
                className={inputBaseClasses}
              />
            </FormField>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-outline-variant/40">
            <FormField label="Sedan (USD)">
              <input
                type="number"
                value={sedanUsd}
                onChange={(e) => setSedanUsd(Number(e.target.value) || 0)}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="SUV (USD)">
              <input
                type="number"
                value={suvUsd}
                onChange={(e) => setSuvUsd(Number(e.target.value) || 0)}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="KDH Van (USD)">
              <input
                type="number"
                value={vanUsd}
                onChange={(e) => setVanUsd(Number(e.target.value) || 0)}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="VIP (USD)">
              <input
                type="number"
                value={vipUsd}
                onChange={(e) => setVipUsd(Number(e.target.value) || 0)}
                className={inputBaseClasses}
              />
            </FormField>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-lg border border-outline-variant px-4 py-2 text-xs font-bold text-tertiary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-primary px-5 py-2 text-xs font-bold text-white"
            >
              Save Route
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmationDialog
        open={Boolean(deleteId)}
        onClose={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) {
            deleteTransferRoute(deleteId);
            showToast('Route Deleted', 'Airport transfer corridor removed.', 'info');
          }
        }}
        title="Delete Transfer Route?"
        message="This will remove the corridor from the public Airport Transfers directory."
        confirmLabel="Delete"
        destructive
      />
    </div>
  );
}
