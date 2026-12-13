'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, FileText, MapPin } from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { DataTable, type ColumnDef } from '@/components/admin/DataTable';
import { SearchFilter } from '@/components/admin/SearchFilter';
import { StatusBadge } from '@/components/ui/StatusBadge';
import type { CustomTourRequest } from '@/types';

export default function AdminCustomRequestsPage() {
  const router = useRouter();
  const { customRequests } = useAdminStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = customRequests.filter((r) => {
    const matchesStatus = statusFilter === 'all' || r.status === statusFilter;
    const matchesSearch =
      !search.trim() ||
      r.reference.toLowerCase().includes(search.toLowerCase()) ||
      r.customerName.toLowerCase().includes(search.toLowerCase()) ||
      r.destinations.some((d) => d.toLowerCase().includes(search.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  const columns: ColumnDef<CustomTourRequest>[] = [
    {
      key: 'reference',
      header: 'Reference',
      sortable: true,
      sortValue: (r) => r.reference,
      render: (r) => (
        <div>
          <Link
            href={`/admin/custom-requests/${r.id}`}
            className="font-bold text-primary hover:underline"
          >
            {r.reference}
          </Link>
          <p className="text-[11px] text-outline">{r.createdAt}</p>
        </div>
      ),
    },
    {
      key: 'guest',
      header: 'Guest & Origin',
      sortable: true,
      sortValue: (r) => r.customerName,
      render: (r) => (
        <div>
          <p className="font-bold text-tertiary">{r.customerName}</p>
          <p className="text-[11px] text-outline">
            {r.country} · {r.adults} Adults{r.children > 0 ? `, ${r.children} Kids` : ''}
          </p>
        </div>
      ),
    },
    {
      key: 'destinations',
      header: 'Requested Regions',
      render: (r) => (
        <div>
          <p className="font-semibold text-tertiary flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-secondary shrink-0" />
            {r.destinations.join(' → ')}
          </p>
          <p className="text-[11px] text-outline">
            {r.arrivalDate} – {r.departureDate} · {r.vehicleTier}
          </p>
        </div>
      ),
    },
    {
      key: 'budget',
      header: 'Budget Target',
      render: (r) => (
        <span className="font-semibold text-tertiary text-xs">{r.budgetEstimate}</span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (r) => <StatusBadge status={r.status} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (r) => (
        <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
          <Link
            href={`/admin/custom-requests/${r.id}`}
            className="rounded-lg border border-outline-variant/70 p-1.5 text-primary hover:bg-primary-fixed/40"
            title="Plan Itinerary"
          >
            <Eye className="h-4 w-4" />
          </Link>
          <Link
            href={`/admin/quotations/create?fromRequest=${r.id}`}
            className="rounded-lg border border-outline-variant/70 p-1.5 text-secondary hover:bg-secondary-fixed/50"
            title="Generate Quotation"
          >
            <FileText className="h-4 w-4" />
          </Link>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-tertiary">
          Custom Tour Requests
        </h1>
        <p className="text-sm text-on-surface-variant">
          Review bespoke customer itineraries, refine daily routing plans, and convert leads into formal quotations.
        </p>
      </div>

      <SearchFilter
        search={search}
        onSearchChange={setSearch}
        placeholder="Search request ref, guest, or destination..."
        filters={[
          {
            label: 'Status',
            value: statusFilter,
            onChange: setStatusFilter,
            options: [
              { label: 'All Requests', value: 'all' },
              { label: 'New', value: 'new' },
              { label: 'Planning', value: 'planning' },
              { label: 'Quoted', value: 'quoted' },
              { label: 'Converted', value: 'converted' },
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
        keyField={(r) => r.id}
        onRowClick={(r) => router.push(`/admin/custom-requests/${r.id}`)}
      />
    </div>
  );
}
