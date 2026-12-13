'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Plus, Eye } from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useCurrency } from '@/context/CurrencyContext';
import { useToast } from '@/context/ToastContext';
import { DataTable, type ColumnDef } from '@/components/admin/DataTable';
import { SearchFilter } from '@/components/admin/SearchFilter';
import { Modal } from '@/components/ui/Modal';
import { FormField, inputBaseClasses } from '@/components/ui/FormField';
import type { Customer } from '@/types';

export default function AdminCustomersPage() {
  const router = useRouter();
  const { customers, saveCustomer } = useAdminStore();
  const { formatPrice } = useCurrency();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [tierFilter, setTierFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('United Kingdom');
  const [vipTier, setVipTier] = useState<Customer['vipTier']>('Standard');

  const filtered = customers.filter((c) => {
    const matchesTier = tierFilter === 'all' || c.vipTier === tierFilter;
    const matchesQ =
      !search.trim() ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.country.toLowerCase().includes(search.toLowerCase());
    return matchesTier && matchesQ;
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    saveCustomer({
      id: `cust-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim() || '+44 7700 900000',
      country,
      vipTier,
      totalBookings: 0,
      lifetimeSpendUsd: 0,
      lastTripDate: 'New Profile',
      notes: '',
      joinedAt: '2026-01-15',
    });
    setModalOpen(false);
    setName('');
    setEmail('');
    showToast('Customer Added', 'Guest profile saved to CRM.', 'success');
  };

  const columns: ColumnDef<Customer>[] = [
    {
      key: 'name',
      header: 'Guest Name',
      sortable: true,
      sortValue: (c) => c.name,
      render: (c) => (
        <div>
          <Link href={`/admin/customers/${c.id}`} className="font-bold text-primary hover:underline">
            {c.name}
          </Link>
          <p className="text-[11px] text-outline">{c.email}</p>
        </div>
      ),
    },
    {
      key: 'country',
      header: 'Country & Phone',
      render: (c) => (
        <div>
          <p className="font-semibold text-tertiary">{c.country}</p>
          <p className="text-[11px] text-outline">{c.phone}</p>
        </div>
      ),
    },
    {
      key: 'tier',
      header: 'Loyalty Tier',
      render: (c) => (
        <span
          className={
            c.vipTier === 'VIP Platinum'
              ? 'rounded-full bg-tertiary px-2.5 py-0.5 text-[10px] font-bold text-champagne'
              : c.vipTier === 'VIP Gold'
                ? 'rounded-full bg-secondary-fixed px-2.5 py-0.5 text-[10px] font-bold text-on-secondary-fixed'
                : 'rounded-full bg-soft-grey px-2.5 py-0.5 text-[10px] font-bold text-on-surface-variant'
          }
        >
          {c.vipTier}
        </span>
      ),
    },
    {
      key: 'bookings',
      header: 'Trips',
      sortable: true,
      sortValue: (c) => c.totalBookings,
      render: (c) => <span className="font-bold text-tertiary tabular-nums">{c.totalBookings}</span>,
    },
    {
      key: 'spend',
      header: 'Lifetime Value',
      sortable: true,
      sortValue: (c) => c.lifetimeSpendUsd,
      render: (c) => (
        <span className="font-bold text-primary tabular-nums">
          {formatPrice(c.lifetimeSpendUsd)}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Dossier',
      render: (c) => (
        <Link
          href={`/admin/customers/${c.id}`}
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1 rounded-lg border border-outline-variant px-2.5 py-1 text-xs font-bold text-primary hover:bg-primary-fixed/30"
        >
          <Eye className="h-3.5 w-3.5" />
          <span>View</span>
        </Link>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-tertiary">
            Customers &amp; VIP Relations
          </h1>
          <p className="text-sm text-on-surface-variant">
            Manage guest dossiers, loyalty tiers, historical trips, and personalized chauffeur preferences.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-white hover:bg-tertiary shadow-cta-blue"
        >
          <Plus className="h-4 w-4" />
          <span>Add Customer</span>
        </button>
      </div>

      <SearchFilter
        search={search}
        onSearchChange={setSearch}
        placeholder="Search guest name, email, or country..."
        filters={[
          {
            label: 'VIP Tier',
            value: tierFilter,
            onChange: setTierFilter,
            options: [
              { label: 'All Tiers', value: 'all' },
              { label: 'VIP Platinum', value: 'VIP Platinum' },
              { label: 'VIP Gold', value: 'VIP Gold' },
              { label: 'Standard', value: 'Standard' },
            ],
          },
        ]}
        onReset={() => {
          setSearch('');
          setTierFilter('all');
        }}
      />

      <DataTable
        data={filtered}
        columns={columns}
        keyField={(c) => c.id}
        onRowClick={(c) => router.push(`/admin/customers/${c.id}`)}
      />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add Guest Profile">
        <form onSubmit={handleAdd} className="space-y-4">
          <FormField label="Full Name" required>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputBaseClasses}
            />
          </FormField>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormField label="Email" required>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="Phone / WhatsApp">
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={inputBaseClasses}
              />
            </FormField>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormField label="Country">
              <input
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="VIP Tier">
              <select
                value={vipTier}
                onChange={(e) => setVipTier(e.target.value as Customer['vipTier'])}
                className={inputBaseClasses}
              >
                <option value="Standard">Standard</option>
                <option value="VIP Gold">VIP Gold</option>
                <option value="VIP Platinum">VIP Platinum</option>
              </select>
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
              Save Guest
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
