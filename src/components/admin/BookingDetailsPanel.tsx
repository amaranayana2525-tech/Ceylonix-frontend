'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  UserCheck,
  Car,
  Plane,
  Calendar,
  MapPin,
  FileText,
  Send,
  Lock,
  Phone,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react';
import type { Booking, BookingStatus } from '@/types';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useCurrency } from '@/context/CurrencyContext';
import { useToast } from '@/context/ToastContext';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { SafeImage } from '@/components/ui/SafeImage';
import { Modal } from '@/components/ui/Modal';
import { inputBaseClasses } from '@/components/ui/FormField';
import { IMAGES } from '@/data/images';
import { getWhatsAppUrl } from '@/lib/utils';

const STATUS_OPTIONS: BookingStatus[] = [
  'new',
  'pending-review',
  'quote-sent',
  'confirmed',
  'in-progress',
  'completed',
  'cancelled',
];

export function BookingDetailsPanel({ booking }: { booking: Booking }) {
  const { vehicles, updateBookingStatus, assignVehicleToBooking, addBookingNote } =
    useAdminStore();
  const { formatPrice } = useCurrency();
  const { showToast } = useToast();

  const [noteInput, setNoteInput] = useState('');
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [selectedVehicleId, setSelectedVehicleId] = useState(
    booking.vehicleId || vehicles[0]?.id || ''
  );
  const [driverName, setDriverName] = useState(booking.driverName || 'Nimal Perera');
  const [driverPhone, setDriverPhone] = useState(
    booking.driverPhone || '+94 77 344 8920'
  );

  const assignedVehicle = vehicles.find((v) => v.id === booking.vehicleId) || vehicles[0];

  const handleStatusChange = (nextStatus: BookingStatus) => {
    updateBookingStatus(booking.id, nextStatus);
    showToast('Booking Status Updated', `${booking.reference} marked as ${nextStatus}.`, 'success');
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    addBookingNote(booking.id, noteInput.trim());
    setNoteInput('');
    showToast('Internal Note Saved', 'Note appended to dispatch dossier.', 'info');
  };

  const handleAssignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    assignVehicleToBooking(booking.id, selectedVehicleId, driverName, driverPhone);
    setAssignModalOpen(false);
    showToast(
      'Fleet & Chauffeur Assigned',
      `Dispatched ${driverName} for ${booking.reference}.`,
      'success'
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/admin/bookings"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Bookings Console</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Update booking status"
            value={booking.status}
            onChange={(e) => handleStatusChange(e.target.value as BookingStatus)}
            className="rounded-lg border border-outline-variant bg-white px-3 py-2 text-xs font-bold text-tertiary focus:border-primary focus:outline-none"
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                Status: {s.toUpperCase()}
              </option>
            ))}
          </select>

          <Link
            href={`/admin/quotations/create?fromBooking=${booking.id}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-secondary px-4 py-2 text-xs font-bold text-white hover:bg-secondary-dark transition-colors"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Create Quotation</span>
          </Link>

          <button
            type="button"
            onClick={() => setAssignModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-bold text-white hover:bg-tertiary transition-colors"
          >
            <Car className="h-3.5 w-3.5" />
            <span>Assign Vehicle &amp; Driver</span>
          </button>
        </div>
      </div>

      {/* Header Banner */}
      <div className="rounded-2xl bg-white p-6 card-surface flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="rounded-md bg-tertiary px-2.5 py-1 text-xs font-bold text-champagne">
              {booking.reference}
            </span>
            <span className="rounded-md bg-secondary-fixed px-2.5 py-1 text-[11px] font-bold text-on-secondary-fixed">
              {booking.vipTier}
            </span>
            <StatusBadge status={booking.status} />
          </div>
          <h1 className="font-serif text-3xl font-semibold text-tertiary">
            {booking.customerName}
          </h1>
          <p className="mt-1 text-xs text-on-surface-variant">
            {booking.nationality} · Created {booking.createdAt} · {booking.serviceType}
          </p>
        </div>

        <div className="rounded-xl bg-soft-grey p-4 border border-outline-variant/50 text-right">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-outline">
            Estimated Booking Value
          </span>
          <p className="text-2xl font-bold text-primary tabular-nums">
            {formatPrice(booking.estimatedValueUsd)}
          </p>
          <p className="text-xs text-on-surface-variant tabular-nums">
            Deposit Cleared: {formatPrice(booking.depositPaidUsd)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Dossier Column */}
        <div className="lg:col-span-8 space-y-6">
          {/* Guest & Manifest */}
          <div className="rounded-2xl bg-white p-6 card-surface space-y-4">
            <h2 className="font-serif text-xl font-semibold text-tertiary">
              Guest Dossier &amp; Circuit Manifest
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
              <div className="rounded-xl bg-surface p-3.5">
                <span className="text-[10px] font-bold uppercase text-outline">Email</span>
                <p className="font-semibold text-tertiary break-all">{booking.customerEmail}</p>
              </div>
              <div className="rounded-xl bg-surface p-3.5">
                <span className="text-[10px] font-bold uppercase text-outline">
                  WhatsApp / Direct Phone
                </span>
                <p className="font-semibold text-tertiary">{booking.customerPhone}</p>
              </div>
              <div className="rounded-xl bg-surface p-3.5">
                <span className="text-[10px] font-bold uppercase text-outline">Service</span>
                <p className="font-semibold text-tertiary">{booking.serviceTitle}</p>
              </div>
              <div className="rounded-xl bg-surface p-3.5">
                <span className="text-[10px] font-bold uppercase text-outline">Route Corridor</span>
                <p className="font-semibold text-tertiary flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-secondary shrink-0" />
                  {booking.routeSummary}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              <div className="rounded-xl border border-outline-variant/50 p-3">
                <span className="text-[10px] font-bold uppercase text-outline">Travel Dates</span>
                <p className="text-xs font-bold text-tertiary mt-0.5 flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-primary" />
                  {booking.startDate}
                </p>
              </div>
              <div className="rounded-xl border border-outline-variant/50 p-3">
                <span className="text-[10px] font-bold uppercase text-outline">Passengers</span>
                <p className="text-xs font-bold text-tertiary mt-0.5">
                  {booking.adults} Adults, {booking.children} Kids
                </p>
              </div>
              <div className="rounded-xl border border-outline-variant/50 p-3">
                <span className="text-[10px] font-bold uppercase text-outline">Luggage</span>
                <p className="text-xs font-bold text-tertiary mt-0.5">
                  {booking.luggageCount} Suitcases
                </p>
              </div>
              <div className="rounded-xl border border-outline-variant/50 p-3">
                <span className="text-[10px] font-bold uppercase text-outline">Flight</span>
                <p className="text-xs font-bold text-tertiary mt-0.5 flex items-center gap-1">
                  <Plane className="h-3.5 w-3.5 text-secondary" />
                  {booking.flightNumber || 'Not Required'}
                </p>
              </div>
            </div>
          </div>

          {/* Concierge Requests */}
          <div className="rounded-2xl bg-white p-6 card-surface space-y-3">
            <h2 className="font-serif text-xl font-semibold text-tertiary">
              Guest Directives &amp; Special Handling
            </h2>
            <p className="rounded-xl bg-secondary-fixed/40 border border-secondary/25 p-4 text-sm text-on-secondary-fixed leading-relaxed">
              {booking.specialRequests || 'No special directives logged for this reservation.'}
            </p>
          </div>

          {/* Audit Log */}
          <div className="rounded-2xl bg-white p-6 card-surface space-y-4">
            <h2 className="font-serif text-xl font-semibold text-tertiary">
              Booking Activity Audit Log
            </h2>
            <div className="space-y-3">
              {booking.auditLog.map((entry, idx) => (
                <div key={idx} className="flex items-start gap-3 text-xs">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-tertiary">{entry.message}</p>
                    <p className="text-outline">{entry.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Dispatch & Internal Notes Column */}
        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl bg-white p-6 card-surface space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg font-semibold text-tertiary">
                Dispatch Allocation
              </h3>
              <button
                type="button"
                onClick={() => setAssignModalOpen(true)}
                className="text-xs font-bold text-primary hover:underline"
              >
                Re-assign
              </button>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-soft-grey p-3">
              <SafeImage
                src={IMAGES.chauffeurNimal}
                alt={booking.driverName || 'Assigned Chauffeur'}
                className="h-12 w-12 rounded-full object-cover ring-2 ring-champagne/60"
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-tertiary">
                  {booking.driverName || 'Unassigned Chauffeur'}
                </p>
                <p className="text-[11px] text-on-surface-variant">
                  SLTDA Senior Chauffeur-Guide
                </p>
                <p className="text-xs font-semibold text-primary mt-0.5">
                  {booking.driverPhone || 'Pending assignment'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={`tel:${booking.driverPhone || '+94773448920'}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-outline-variant px-3 py-2 text-xs font-bold text-tertiary hover:bg-surface-container-low"
              >
                <Phone className="h-3.5 w-3.5" />
                Call Driver
              </a>
              <a
                href={getWhatsAppUrl(`Dispatch update for ${booking.reference} (${booking.customerName})`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-secondary-fixed px-3 py-2 text-xs font-bold text-on-secondary-fixed"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>

            {assignedVehicle && (
              <div className="rounded-xl border border-outline-variant/50 overflow-hidden">
                <SafeImage
                  src={assignedVehicle.image}
                  alt={booking.vehicleName}
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="p-3 bg-surface">
                  <p className="text-xs font-bold text-tertiary">{booking.vehicleName}</p>
                  <p className="text-[11px] text-outline mt-0.5">
                    {assignedVehicle.registration} · {assignedVehicle.lastInspection}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Internal Private Notes */}
          <div className="rounded-2xl bg-white p-6 card-surface space-y-4">
            <div className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-secondary" />
              <h3 className="font-serif text-lg font-semibold text-tertiary">
                Internal Operational Notes
              </h3>
            </div>
            <p className="rounded-lg bg-secondary-fixed/50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-on-secondary-fixed">
              Strictly Internal · Not Shared With Guest
            </p>

            <div className="space-y-2.5 max-h-60 overflow-y-auto">
              {booking.internalNotes.length === 0 ? (
                <p className="text-xs text-outline italic">No internal notes recorded yet.</p>
              ) : (
                booking.internalNotes.map((n) => (
                  <div key={n.id} className="rounded-xl bg-soft-grey p-3 text-xs space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-bold text-outline">
                      <span className="text-tertiary">{n.author}</span>
                      <span>{n.timestamp}</span>
                    </div>
                    <p className="text-on-surface-variant leading-relaxed">{n.text}</p>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handleSaveNote} className="space-y-2">
              <textarea
                rows={2}
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="Type internal dispatch note or chauffeur directive..."
                className={inputBaseClasses}
              />
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-bold text-white hover:bg-tertiary"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Save Internal Note</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Assign Vehicle & Driver Modal */}
      <Modal
        open={assignModalOpen}
        onClose={() => setAssignModalOpen(false)}
        title="Assign Fleet Vehicle & Chauffeur"
        subtitle={`Allocation for ${booking.reference} · ${booking.customerName}`}
      >
        <form onSubmit={handleAssignSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">
              Select Fleet Vehicle
            </label>
            <select
              value={selectedVehicleId}
              onChange={(e) => {
                setSelectedVehicleId(e.target.value);
                const found = vehicles.find((v) => v.id === e.target.value);
                if (found?.assignedDriver) setDriverName(found.assignedDriver);
              }}
              className={inputBaseClasses}
            >
              {vehicles.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name} ({v.registration}) — {v.status}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">
                Chauffeur Name
              </label>
              <div className="relative">
                <UserCheck className="h-4 w-4 text-primary absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={driverName}
                  onChange={(e) => setDriverName(e.target.value)}
                  className={`${inputBaseClasses} pl-9`}
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">
                Chauffeur Phone
              </label>
              <input
                type="tel"
                value={driverPhone}
                onChange={(e) => setDriverPhone(e.target.value)}
                className={inputBaseClasses}
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setAssignModalOpen(false)}
              className="rounded-lg border border-outline-variant px-4 py-2 text-xs font-bold text-tertiary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-primary px-5 py-2 text-xs font-bold text-white hover:bg-tertiary"
            >
              Confirm Dispatch
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
