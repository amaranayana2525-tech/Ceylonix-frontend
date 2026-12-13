'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Plus,
  Trash2,
  Printer,
  Send,
  Save,
  Copy,
  Lock,
  ShieldCheck,
  MessageCircle,
} from 'lucide-react';
import type { CurrencyCode, Quotation, QuotationLineItem, QuotationStatus } from '@/types';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useToast } from '@/context/ToastContext';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { FormField, inputBaseClasses } from '@/components/ui/FormField';
import { formatCurrency, generateReference, getWhatsAppUrl } from '@/lib/utils';

interface QuotationBuilderProps {
  initialQuotation?: Quotation;
  prefillBookingId?: string;
  prefillRequestId?: string;
}

export function QuotationBuilder({
  initialQuotation,
  prefillBookingId,
  prefillRequestId,
}: QuotationBuilderProps) {
  const router = useRouter();
  const { bookings, customRequests, saveQuotation } = useAdminStore();
  const { showToast } = useToast();

  const sourceBooking = prefillBookingId
    ? bookings.find((b) => b.id === prefillBookingId)
    : undefined;
  const sourceRequest = prefillRequestId
    ? customRequests.find((r) => r.id === prefillRequestId)
    : undefined;

  const [quoteId] = useState(initialQuotation?.id || generateReference('Q'));
  const [customerName, setCustomerName] = useState(
    initialQuotation?.customerName ||
      sourceBooking?.customerName ||
      sourceRequest?.customerName ||
      'New Guest Inquiry'
  );
  const [customerEmail, setCustomerEmail] = useState(
    initialQuotation?.customerEmail ||
      sourceBooking?.customerEmail ||
      sourceRequest?.customerEmail ||
      ''
  );
  const [customerPhone, setCustomerPhone] = useState(
    initialQuotation?.customerPhone ||
      sourceBooking?.customerPhone ||
      sourceRequest?.customerPhone ||
      ''
  );
  const [serviceType, setServiceType] = useState(
    initialQuotation?.serviceType ||
      sourceBooking?.serviceType ||
      'Multi-Day Bespoke Circuit'
  );
  const [tourTitle, setTourTitle] = useState(
    initialQuotation?.tourTitle ||
      sourceBooking?.serviceTitle ||
      (sourceRequest ? `${sourceRequest.destinations.join(' → ')} Bespoke Circuit` : 'Ceylon Grand Splendor (07D)')
  );
  const [routeText, setRouteText] = useState(
    initialQuotation?.routeStops.join(' → ') ||
      sourceBooking?.routeSummary ||
      sourceRequest?.destinations.join(' → ') ||
      'Colombo (CMB) → Sigiriya → Kandy → Nuwara Eliya → Galle Fort'
  );
  const [travelDates, setTravelDates] = useState(
    initialQuotation?.travelDates ||
      (sourceBooking ? `${sourceBooking.startDate} – ${sourceBooking.endDate}` : '') ||
      (sourceRequest ? `${sourceRequest.arrivalDate} – ${sourceRequest.departureDate}` : '18 Jan 2026 – 24 Jan 2026')
  );
  const [adults, setAdults] = useState(
    initialQuotation?.adults ?? sourceBooking?.adults ?? sourceRequest?.adults ?? 2
  );
  const [children, setChildren] = useState(
    initialQuotation?.children ?? sourceBooking?.children ?? sourceRequest?.children ?? 0
  );
  const [vehicleTier, setVehicleTier] = useState(
    initialQuotation?.vehicleTier ||
      sourceBooking?.vehicleName ||
      sourceRequest?.vehicleTier ||
      'Toyota Land Cruiser Prado VIP 4x4'
  );
  const [currency, setCurrency] = useState<CurrencyCode>(
    initialQuotation?.currency || 'USD'
  );
  const [status, setStatus] = useState<QuotationStatus>(
    initialQuotation?.status || 'draft'
  );

  const [lineItems, setLineItems] = useState<QuotationLineItem[]>(
    initialQuotation?.lineItems || [
      {
        id: 'li-init-1',
        category: 'Vehicle Allocation',
        description: `${vehicleTier} (Fuel, tolls & unlimited expressways)`,
        qty: 1,
        days: 5,
        unitPriceUsd: 130,
      },
      {
        id: 'li-init-2',
        category: 'Senior Chauffeur-Guide',
        description: 'English-speaking SLTDA chauffeur (accommodation & meals covered)',
        qty: 1,
        days: 5,
        unitPriceUsd: 40,
      },
    ]
  );

  const [discountPercent, setDiscountPercent] = useState(
    initialQuotation?.discountPercent ?? 5
  );
  const [applyTdlTax, setApplyTdlTax] = useState(
    initialQuotation?.applyTdlTax ?? true
  );
  const [applyServiceTax, setApplyServiceTax] = useState(
    initialQuotation?.applyServiceTax ?? true
  );
  const [depositPercent, setDepositPercent] = useState(
    initialQuotation?.depositPercent ?? 30
  );

  // Strictly Internal Costs (NEVER shown on client proposal)
  const [chauffeurAllowanceUsd, setChauffeurAllowanceUsd] = useState(
    initialQuotation?.internalCosts.chauffeurAllowanceUsd ?? 140
  );
  const [fuelTollsUsd, setFuelTollsUsd] = useState(
    initialQuotation?.internalCosts.fuelTollsUsd ?? 180
  );
  const [safariTicketsUsd, setSafariTicketsUsd] = useState(
    initialQuotation?.internalCosts.safariTicketsUsd ?? 0
  );
  const [hotelNetUsd, setHotelNetUsd] = useState(
    initialQuotation?.internalCosts.hotelNetUsd ?? 0
  );
  const [internalNotes, setInternalNotes] = useState(
    initialQuotation?.internalCosts.notes ??
      'Internal dispatch note: verify expressway pass and king coconut arrival welcome.'
  );

  // Calculations
  const subtotalUsd = lineItems.reduce(
    (sum, item) => sum + item.qty * item.days * item.unitPriceUsd,
    0
  );
  const discountAmountUsd = subtotalUsd * (discountPercent / 100);
  const afterDiscountUsd = Math.max(0, subtotalUsd - discountAmountUsd);
  const tdlAmountUsd = applyTdlTax ? afterDiscountUsd * 0.01 : 0;
  const serviceAmountUsd = applyServiceTax ? afterDiscountUsd * 0.05 : 0;
  const grandTotalUsd = afterDiscountUsd + tdlAmountUsd + serviceAmountUsd;
  const depositDueUsd = grandTotalUsd * (depositPercent / 100);

  const totalInternalCostUsd =
    chauffeurAllowanceUsd + fuelTollsUsd + safariTicketsUsd + hotelNetUsd;
  const netMarginUsd = grandTotalUsd - totalInternalCostUsd;
  const marginPercent =
    grandTotalUsd > 0 ? Math.round((netMarginUsd / grandTotalUsd) * 1000) / 10 : 0;

  const addQuickItem = (category: string, description: string, unitPriceUsd: number) => {
    setLineItems((prev) => [
      ...prev,
      {
        id: `li-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        category,
        description,
        qty: 1,
        days: 1,
        unitPriceUsd,
      },
    ]);
  };

  const updateLineItem = (id: string, patch: Partial<QuotationLineItem>) => {
    setLineItems((prev) => prev.map((li) => (li.id === id ? { ...li, ...patch } : li)));
  };

  const removeLineItem = (id: string) => {
    setLineItems((prev) => prev.filter((li) => li.id !== id));
  };

  const handlePersist = (nextStatus: QuotationStatus) => {
    const payload: Quotation = {
      id: quoteId,
      quoteNumber: `#${quoteId}`,
      bookingRef: sourceBooking?.reference || initialQuotation?.bookingRef,
      customerId: sourceBooking?.customerId || initialQuotation?.customerId || 'cust-new',
      customerName,
      customerEmail,
      customerPhone,
      serviceType,
      tourTitle,
      routeStops: routeText
        .split('→')
        .map((s) => s.trim())
        .filter(Boolean),
      travelDates,
      adults,
      children,
      vehicleTier,
      currency,
      lineItems,
      discountPercent,
      applyTdlTax,
      applyServiceTax,
      depositPercent,
      status: nextStatus,
      validUntil: '2026-02-15',
      createdAt: initialQuotation?.createdAt || '15 Jan 2026',
      internalCosts: {
        chauffeurAllowanceUsd,
        fuelTollsUsd,
        safariTicketsUsd,
        hotelNetUsd,
        notes: internalNotes,
      },
    };
    setStatus(nextStatus);
    saveQuotation(payload);
    showToast(
      nextStatus === 'sent' ? 'Quotation Marked as Sent' : 'Quotation Saved',
      `${payload.quoteNumber} saved for ${customerName}.`,
      'success'
    );
    if (!initialQuotation) {
      router.push(`/admin/quotations/${quoteId}`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-5 card-surface no-print">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-tertiary px-2.5 py-0.5 text-xs font-bold text-champagne">
              #{quoteId}
            </span>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as QuotationStatus)}
              className="rounded-md border border-outline-variant bg-surface px-2.5 py-1 text-xs font-bold text-tertiary"
            >
              <option value="draft">Draft</option>
              <option value="sent">Sent to Guest</option>
              <option value="accepted">Accepted</option>
              <option value="expired">Expired</option>
            </select>
          </div>
          <h1 className="mt-1 font-serif text-2xl font-semibold text-tertiary">
            Create &amp; Preview Travel Quotation
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => handlePersist('draft')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-outline-variant bg-white px-4 py-2 text-xs font-bold text-tertiary hover:bg-surface-container-low"
          >
            <Save className="h-4 w-4" />
            <span>Save Draft</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-outline-variant bg-white px-4 py-2 text-xs font-bold text-tertiary hover:bg-surface-container-low"
          >
            <Printer className="h-4 w-4" />
            <span>Print / PDF</span>
          </button>
          <button
            type="button"
            onClick={() => handlePersist('sent')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-5 py-2 text-xs font-bold text-white hover:bg-tertiary shadow-cta-blue"
          >
            <Send className="h-4 w-4" />
            <span>Save &amp; Send to Guest</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Left Editor Panel (Hidden during Print) */}
        <div className="xl:col-span-7 space-y-6 no-print">
          {/* Customer & Journey Details */}
          <div className="rounded-2xl bg-white p-6 card-surface space-y-4">
            <h2 className="font-serif text-lg font-semibold text-tertiary">
              1. Guest &amp; Journey Parameters
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <FormField label="Guest Name">
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className={inputBaseClasses}
                />
              </FormField>
              <FormField label="Email">
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className={inputBaseClasses}
                />
              </FormField>
              <FormField label="WhatsApp / Phone">
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className={inputBaseClasses}
                />
              </FormField>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <FormField label="Tour / Proposal Title" className="sm:col-span-2">
                <input
                  type="text"
                  value={tourTitle}
                  onChange={(e) => setTourTitle(e.target.value)}
                  className={inputBaseClasses}
                />
              </FormField>
              <FormField label="Proposal Currency">
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                  className={inputBaseClasses}
                >
                  <option value="USD">USD ($)</option>
                  <option value="LKR">LKR (Rs)</option>
                  <option value="EUR">EUR (€)</option>
                </select>
              </FormField>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <FormField label="Service Category">
                <input
                  type="text"
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className={inputBaseClasses}
                />
              </FormField>
              <FormField label="Travel Dates">
                <input
                  type="text"
                  value={travelDates}
                  onChange={(e) => setTravelDates(e.target.value)}
                  className={inputBaseClasses}
                />
              </FormField>
              <FormField label="Vehicle Tier">
                <input
                  type="text"
                  value={vehicleTier}
                  onChange={(e) => setVehicleTier(e.target.value)}
                  className={inputBaseClasses}
                />
              </FormField>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
              <FormField label="Route Corridor (→ separated)" className="sm:col-span-2">
                <input
                  type="text"
                  value={routeText}
                  onChange={(e) => setRouteText(e.target.value)}
                  className={inputBaseClasses}
                />
              </FormField>
              <FormField label="Adults">
                <input
                  type="number"
                  min={1}
                  value={adults}
                  onChange={(e) => setAdults(Number(e.target.value) || 1)}
                  className={inputBaseClasses}
                />
              </FormField>
              <FormField label="Children">
                <input
                  type="number"
                  min={0}
                  value={children}
                  onChange={(e) => setChildren(Number(e.target.value) || 0)}
                  className={inputBaseClasses}
                />
              </FormField>
            </div>
          </div>

          {/* Line Items */}
          <div className="rounded-2xl bg-white p-6 card-surface space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-serif text-lg font-semibold text-tertiary">
                2. Quotation Line Items (Customer Visible)
              </h2>
              <button
                type="button"
                onClick={() => addQuickItem('Custom Service', 'Bespoke island service', 50)}
                className="inline-flex items-center gap-1 rounded-lg bg-primary px-3.5 py-2 text-xs font-bold text-white hover:bg-tertiary"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Line Item</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              <span className="font-bold uppercase text-outline mr-1">Quick Add:</span>
              <button
                type="button"
                onClick={() =>
                  addQuickItem('Vehicle Allocation', 'Toyota Prado VIP 4x4 daily rate', 140)
                }
                className="rounded-md bg-soft-grey px-2.5 py-1 font-semibold text-tertiary hover:bg-primary-fixed/50"
              >
                + Vehicle
              </button>
              <button
                type="button"
                onClick={() =>
                  addQuickItem('Chauffeur-Guide', 'SLTDA English chauffeur-guide', 45)
                }
                className="rounded-md bg-soft-grey px-2.5 py-1 font-semibold text-tertiary hover:bg-primary-fixed/50"
              >
                + Chauffeur
              </button>
              <button
                type="button"
                onClick={() =>
                  addQuickItem('Boutique Stays', '4-Star / 5-Star half-board stay', 150)
                }
                className="rounded-md bg-soft-grey px-2.5 py-1 font-semibold text-tertiary hover:bg-primary-fixed/50"
              >
                + Accommodation
              </button>
              <button
                type="button"
                onClick={() =>
                  addQuickItem('Safari Excursion', 'Yala / Minneriya 4x4 Safari Jeep', 95)
                }
                className="rounded-md bg-soft-grey px-2.5 py-1 font-semibold text-tertiary hover:bg-primary-fixed/50"
              >
                + Safari
              </button>
              <button
                type="button"
                onClick={() =>
                  addQuickItem('Airport VIP', 'BIA Meet & Greet + King Coconuts', 45)
                }
                className="rounded-md bg-soft-grey px-2.5 py-1 font-semibold text-tertiary hover:bg-primary-fixed/50"
              >
                + Airport VIP
              </button>
            </div>

            <div className="space-y-3">
              {lineItems.map((item) => {
                const rowTotal = item.qty * item.days * item.unitPriceUsd;
                return (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 gap-2.5 rounded-xl border border-outline-variant/50 bg-surface p-3 sm:grid-cols-12 sm:items-center"
                  >
                    <div className="sm:col-span-5 space-y-1">
                      <input
                        type="text"
                        value={item.category}
                        onChange={(e) => updateLineItem(item.id, { category: e.target.value })}
                        placeholder="Category"
                        className="w-full rounded border border-outline-variant/60 bg-white px-2.5 py-1 text-xs font-bold text-tertiary"
                      />
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) => updateLineItem(item.id, { description: e.target.value })}
                        placeholder="Description"
                        className="w-full rounded border border-outline-variant/60 bg-white px-2.5 py-1 text-xs text-on-surface-variant"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-bold uppercase text-outline">Qty</label>
                      <input
                        type="number"
                        min={1}
                        value={item.qty}
                        onChange={(e) =>
                          updateLineItem(item.id, { qty: Math.max(1, Number(e.target.value) || 1) })
                        }
                        className="w-full rounded border border-outline-variant/60 bg-white px-2 py-1.5 text-xs font-semibold tabular-nums"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-bold uppercase text-outline">Days</label>
                      <input
                        type="number"
                        min={1}
                        value={item.days}
                        onChange={(e) =>
                          updateLineItem(item.id, { days: Math.max(1, Number(e.target.value) || 1) })
                        }
                        className="w-full rounded border border-outline-variant/60 bg-white px-2 py-1.5 text-xs font-semibold tabular-nums"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-bold uppercase text-outline">
                        Unit (USD)
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={item.unitPriceUsd}
                        onChange={(e) =>
                          updateLineItem(item.id, {
                            unitPriceUsd: Math.max(0, Number(e.target.value) || 0),
                          })
                        }
                        className="w-full rounded border border-outline-variant/60 bg-white px-2 py-1.5 text-xs font-semibold tabular-nums"
                      />
                    </div>
                    <div className="sm:col-span-1 flex items-center justify-between sm:justify-end gap-2">
                      <span className="text-xs font-bold text-primary tabular-nums sm:hidden">
                        {formatCurrency(rowTotal, currency)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeLineItem(item.id)}
                        aria-label="Remove line item"
                        className="rounded-lg p-1.5 text-error hover:bg-error-container/40"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Discounts & Taxes */}
            <div className="grid grid-cols-1 gap-4 border-t border-outline-variant/40 pt-4 sm:grid-cols-3">
              <FormField label="VIP Discount (%)">
                <input
                  type="number"
                  min={0}
                  max={50}
                  value={discountPercent}
                  onChange={(e) => setDiscountPercent(Number(e.target.value) || 0)}
                  className={inputBaseClasses}
                />
              </FormField>

              <FormField label="Deposit Required (%)">
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={depositPercent}
                  onChange={(e) => setDepositPercent(Number(e.target.value) || 0)}
                  className={inputBaseClasses}
                />
              </FormField>

              <div className="space-y-2 pt-2">
                <label className="flex items-center gap-2 text-xs font-semibold text-tertiary cursor-pointer">
                  <input
                    type="checkbox"
                    checked={applyTdlTax}
                    onChange={(e) => setApplyTdlTax(e.target.checked)}
                    className="rounded border-outline-variant text-primary"
                  />
                  <span>Tourism Dev. Levy (1%)</span>
                </label>
                <label className="flex items-center gap-2 text-xs font-semibold text-tertiary cursor-pointer">
                  <input
                    type="checkbox"
                    checked={applyServiceTax}
                    onChange={(e) => setApplyServiceTax(e.target.checked)}
                    className="rounded border-outline-variant text-primary"
                  />
                  <span>Service &amp; Concierge (5%)</span>
                </label>
              </div>
            </div>
          </div>

          {/* Strictly Internal Cost & Margin Card (Separated from Guest Proposal) */}
          <div className="rounded-2xl bg-white p-6 card-surface border-2 border-secondary/35 space-y-4">
            <div className="flex items-center justify-between gap-2 rounded-xl bg-secondary-fixed/60 px-4 py-2.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-on-secondary-fixed">
                <Lock className="h-4 w-4" />
                <span>Strictly Internal / Confidential — Excluded From Guest Proposal</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <FormField label="Chauffeur Per Diem ($)">
                <input
                  type="number"
                  min={0}
                  value={chauffeurAllowanceUsd}
                  onChange={(e) => setChauffeurAllowanceUsd(Number(e.target.value) || 0)}
                  className={inputBaseClasses}
                />
              </FormField>
              <FormField label="Fuel & Expressways ($)">
                <input
                  type="number"
                  min={0}
                  value={fuelTollsUsd}
                  onChange={(e) => setFuelTollsUsd(Number(e.target.value) || 0)}
                  className={inputBaseClasses}
                />
              </FormField>
              <FormField label="Safaris & Passes Net ($)">
                <input
                  type="number"
                  min={0}
                  value={safariTicketsUsd}
                  onChange={(e) => setSafariTicketsUsd(Number(e.target.value) || 0)}
                  className={inputBaseClasses}
                />
              </FormField>
              <FormField label="Hotels Net B2B ($)">
                <input
                  type="number"
                  min={0}
                  value={hotelNetUsd}
                  onChange={(e) => setHotelNetUsd(Number(e.target.value) || 0)}
                  className={inputBaseClasses}
                />
              </FormField>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 rounded-xl bg-soft-grey p-4">
              <div>
                <span className="text-[10px] font-bold uppercase text-outline">
                  Total Operator Cost
                </span>
                <p className="text-lg font-bold text-tertiary tabular-nums">
                  {formatCurrency(totalInternalCostUsd, 'USD')}
                </p>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-outline">
                  Gross Client Revenue
                </span>
                <p className="text-lg font-bold text-primary tabular-nums">
                  {formatCurrency(grandTotalUsd, 'USD')}
                </p>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-outline">
                  Estimated Net Margin
                </span>
                <p
                  className={`text-lg font-bold tabular-nums ${
                    marginPercent >= 25 ? 'text-[#1E7E34]' : 'text-secondary'
                  }`}
                >
                  {formatCurrency(netMarginUsd, 'USD')} ({marginPercent}%)
                </p>
              </div>
            </div>

            <FormField label="Internal Dispatch & Chauffeur Notes">
              <textarea
                rows={2}
                value={internalNotes}
                onChange={(e) => setInternalNotes(e.target.value)}
                className={inputBaseClasses}
              />
            </FormField>
          </div>
        </div>

        {/* Right Live Guest Proposal Preview */}
        <div className="xl:col-span-5">
          <div className="rounded-2xl bg-white p-6 card-surface border-t-4 border-t-primary space-y-5 xl:sticky xl:top-24">
            <div className="flex items-center justify-between border-b border-outline-variant/40 pb-4 no-print">
              <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                Client-Visible Proposal Preview
              </span>
              <span className="rounded-full bg-[#EBF7EE] px-2.5 py-0.5 text-[10px] font-bold text-[#1E7E34]">
                Internal Costs Hidden
              </span>
            </div>

            <div className="flex items-start justify-between gap-4">
              <BrandLogo href="" variant="light" subtitle="Bespoke Journeys" size="sm" />
              <div className="text-right">
                <span className="inline-block rounded bg-secondary-fixed px-2 py-0.5 text-[10px] font-bold uppercase text-on-secondary-fixed">
                  Official Proposal
                </span>
                <p className="mt-1 text-xs font-bold text-tertiary">#{quoteId}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-xl bg-soft-grey p-4 text-xs">
              <div>
                <span className="text-[10px] font-bold uppercase text-outline">Prepared For</span>
                <p className="font-bold text-tertiary">{customerName}</p>
                <p className="text-on-surface-variant truncate">{customerEmail || 'Guest Email'}</p>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-bold uppercase text-outline">Prepared By</span>
                <p className="font-bold text-tertiary">Lakshan Perera</p>
                <p className="text-on-surface-variant">Colombo Dispatch Desk</p>
              </div>
            </div>

            <div className="rounded-xl bg-tertiary p-4 text-white space-y-1.5">
              <p className="font-serif text-base font-semibold text-champagne">{tourTitle}</p>
              <p className="text-xs text-primary-fixed">
                {travelDates} · {adults} Adults{children > 0 ? `, ${children} Children` : ''}
              </p>
              <p className="text-xs text-white/90">
                Fleet: {vehicleTier} · {routeText}
              </p>
            </div>

            <div className="space-y-2.5">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-outline">
                Schedule of Services &amp; Inclusions
              </span>
              {lineItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-3 border-b border-soft-grey pb-2 text-xs"
                >
                  <div>
                    <p className="font-bold text-tertiary">{item.category}</p>
                    <p className="text-on-surface-variant">{item.description}</p>
                  </div>
                  <span className="font-bold text-tertiary tabular-nums shrink-0">
                    {formatCurrency(item.qty * item.days * item.unitPriceUsd, currency)}
                  </span>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-surface p-4 space-y-1.5 text-xs">
              <div className="flex justify-between text-on-surface-variant">
                <span>Gross Services</span>
                <span className="tabular-nums font-semibold">
                  {formatCurrency(subtotalUsd, currency)}
                </span>
              </div>
              {discountPercent > 0 && (
                <div className="flex justify-between text-[#1E7E34]">
                  <span>VIP Privilege Discount ({discountPercent}%)</span>
                  <span className="tabular-nums font-semibold">
                    −{formatCurrency(discountAmountUsd, currency)}
                  </span>
                </div>
              )}
              {(applyTdlTax || applyServiceTax) && (
                <div className="flex justify-between text-on-surface-variant">
                  <span>Statutory Levies &amp; Concierge Admin</span>
                  <span className="tabular-nums font-semibold">
                    +{formatCurrency(tdlAmountUsd + serviceAmountUsd, currency)}
                  </span>
                </div>
              )}
              <div className="flex items-baseline justify-between border-t border-outline-variant/50 pt-2.5">
                <span className="font-bold text-tertiary">Total Investment</span>
                <span className="text-2xl font-bold text-primary tabular-nums">
                  {formatCurrency(grandTotalUsd, currency)}
                </span>
              </div>
              <div className="flex justify-between text-[11px] font-semibold text-secondary pt-1">
                <span>{depositPercent}% Deposit to Confirm</span>
                <span className="tabular-nums">{formatCurrency(depositDueUsd, currency)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-on-surface-variant">
              <ShieldCheck className="h-4 w-4 text-secondary shrink-0" />
              <span>Includes unlimited fuel, expressway tolls &amp; 24/7 dispatch care.</span>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2 no-print">
              <a
                href={getWhatsAppUrl(
                  `Hello ${customerName}, here is your Ceylonix Drive proposal #${quoteId} for ${tourTitle}: Total ${formatCurrency(grandTotalUsd, currency)}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#1E7E34] px-3 py-2 text-xs font-bold text-white hover:opacity-90"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-1 rounded-lg border border-outline-variant px-3 py-2 text-xs font-bold text-tertiary hover:bg-surface-container-low"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>PDF</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(
                    `Ceylonix Drive Quote #${quoteId} — ${tourTitle} (${formatCurrency(grandTotalUsd, currency)})`
                  );
                  showToast('Quote Summary Copied', 'Copied to clipboard.', 'info');
                }}
                className="inline-flex items-center justify-center gap-1 rounded-lg bg-primary px-3 py-2 text-xs font-bold text-white hover:bg-tertiary"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
