'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Plus, Eye, Copy, Trash2 } from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useToast } from '@/context/ToastContext';
import { DataTable, type ColumnDef } from '@/components/admin/DataTable';
import { SearchFilter } from '@/components/admin/SearchFilter';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ConfirmationDialog } from '@/components/ui/ConfirmationDialog';
import type { Quotation } from '@/types';
import { formatCurrency, generateReference } from '@/lib/utils';

export default function AdminQuotationsPage() {
  const router = useRouter();
  const { quotations, saveQuotation, deleteQuotation } = useAdminStore();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = quotations.filter((q) => {
    const matchesStatus = statusFilter === 'all' || q.status === statusFilter;
    const matchesSearch =
      !search.trim() ||
      q.quoteNumber.toLowerCase().includes(search.toLowerCase()) ||
      q.customerName.toLowerCase().includes(search.toLowerCase()) ||
      q.tourTitle.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const computeTotal = (q: Quotation) => {
    const sub = q.lineItems.reduce((s, li) => s + li.qty * li.days * li.unitPriceUsd, 0);
    const afterDisc = sub * (1 - q.discountPercent / 100);
    const tax = (q.applyTdlTax ? 0.01 : 0) + (q.applyServiceTax ? 0.05 : 0);
    return afterDisc * (1 + tax);
  };

  const columns: ColumnDef<Quotation>[] = [
    {
      key: 'quoteNumber',
      header: 'Quotation #',
      sortable: true,
      sortValue: (q) => q.quoteNumber,
      render: (q) => (
        <div>
          <Link
            href={`/admin/quotations/${q.id}`}
            className="font-bold text-primary hover:underline tabular-nums"
          >
            {q.quoteNumber}
          </Link>
          <p className="text-[11px] text-outline">Created {q.createdAt}</p>
        </div>
      ),
    },
    {
      key: 'customer',
      header: 'Guest',
      sortable: true,
      sortValue: (q) => q.customerName,
      render: (q) => (
        <div>
          <p className="font-bold text-tertiary">{q.customerName}</p>
          <p className="text-[11px] text-outline">{q.customerEmail || q.customerPhone}</p>
        </div>
      ),
    },
    {
      key: 'tour',
      header: 'Itinerary & Dates',
      render: (q) => (
        <div>
          <p className="font-semibold text-tertiary line-clamp-1">{q.tourTitle}</p>
          <p className="text-[11px] text-on-surface-variant">{q.travelDates}</p>
        </div>
      ),
    },
    {
      key: 'total',
      header: 'Client Total',
      sortable: true,
      sortValue: (q) => computeTotal(q),
      render: (q) => (
        <span className="font-bold text-primary tabular-nums">
          {formatCurrency(computeTotal(q), q.currency)}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (q) => <StatusBadge status={q.status} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (q) => (
        <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
          <Link
            href={`/admin/quotations/${q.id}`}
            title="Open Quotation"
            className="rounded-lg border border-outline-variant/70 p-1.5 text-primary hover:bg-primary-fixed/40"
          >
            <Eye className="h-4 w-4" />
          </Link>
          <button
            type="button"
            title="Duplicate Quotation"
            onClick={() => {
              const copyId = generateReference('Q');
              saveQuotation({
                ...q,
                id: copyId,
                quoteNumber: `#${copyId}`,
                status: 'draft',
                createdAt: 'Just now',
              });
              showToast('Quotation Duplicated', `Created draft #${copyId}.`, 'info');
            }}
            className="rounded-lg border border-outline-variant/70 p-1.5 text-tertiary hover:bg-surface-container-low"
          >
            <Copy className="h-4 w-4" />
          </button>
          <button
            type="button"
            title="Delete Quotation"
            onClick={() => setDeleteId(q.id)}
            className="rounded-lg border border-outline-variant/70 p-1.5 text-error hover:bg-error-container/40"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-tertiary">
            Quotation Management
          </h1>
          <p className="text-sm text-on-surface-variant">
            Build client-facing proposals with automated tax/discount math and private internal margin tracking.
          </p>
        </div>
        <Link
          href="/admin/quotations/create"
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-white hover:bg-tertiary shadow-cta-blue"
        >
          <Plus className="h-4 w-4" />
          <span>Create Quotation</span>
        </Link>
      </div>

      <SearchFilter
        search={search}
        onSearchChange={setSearch}
        placeholder="Search quote #, guest name, or tour..."
        filters={[
          {
            label: 'Status',
            value: statusFilter,
            onChange: setStatusFilter,
            options: [
              { label: 'All Statuses', value: 'all' },
              { label: 'Draft', value: 'draft' },
              { label: 'Sent', value: 'sent' },
              { label: 'Accepted', value: 'accepted' },
              { label: 'Expired', value: 'expired' },
            ],
          },
        ]}
        onReset={() => {
          setSearch('');
          setStatusFilter('all');
        }}
      />

      <DataTable
        data={filtered}
        columns={columns}
        keyField={(q) => q.id}
        onRowClick={(q) => router.push(`/admin/quotations/${q.id}`)}
      />

      <ConfirmationDialog
        open={Boolean(deleteId)}
        onClose={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) {
            deleteQuotation(deleteId);
            showToast('Quotation Deleted', 'Removed from quotation ledger.', 'info');
          }
        }}
        title="Delete Quotation?"
        message="This will remove the quotation from your active workspace."
        confirmLabel="Delete"
        destructive
      />
    </div>
  );
}
