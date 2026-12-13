'use client';

import React, { useState } from 'react';
import { Plus, Users, Briefcase, Edit, Trash2 } from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useCurrency } from '@/context/CurrencyContext';
import { useToast } from '@/context/ToastContext';
import { SafeImage } from '@/components/ui/SafeImage';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { SearchFilter } from '@/components/admin/SearchFilter';
import { Modal } from '@/components/ui/Modal';
import { ConfirmationDialog } from '@/components/ui/ConfirmationDialog';
import { FormField, inputBaseClasses } from '@/components/ui/FormField';
import { IMAGES } from '@/data/images';
import type { Vehicle, VehicleStatus } from '@/types';

export default function AdminVehiclesPage() {
  const { vehicles, saveVehicle, updateVehicleStatus, deleteVehicle } = useAdminStore();
  const { formatPrice } = useCurrency();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Vehicle | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [category, setCategory] = useState<Vehicle['category']>('Luxury SUV');
  const [model, setModel] = useState('');
  const [registration, setRegistration] = useState('');
  const [passengers, setPassengers] = useState(4);
  const [luggage, setLuggage] = useState(4);
  const [dailyRateUsd, setDailyRateUsd] = useState(140);
  const [assignedDriver, setAssignedDriver] = useState('');

  const filtered = vehicles.filter((v) => {
    const matchesCat = categoryFilter === 'all' || v.category === categoryFilter;
    const matchesQ =
      !search.trim() ||
      v.name.toLowerCase().includes(search.toLowerCase()) ||
      v.registration.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesQ;
  });

  const openModal = (veh?: Vehicle) => {
    if (veh) {
      setEditing(veh);
      setName(veh.name);
      setCategory(veh.category);
      setModel(veh.model);
      setRegistration(veh.registration);
      setPassengers(veh.passengers);
      setLuggage(veh.luggage);
      setDailyRateUsd(veh.dailyRateUsd);
      setAssignedDriver(veh.assignedDriver || '');
    } else {
      setEditing(null);
      setName('Toyota Land Cruiser Prado');
      setCategory('Luxury SUV');
      setModel('2025 Executive 4x4');
      setRegistration('WP CAZ-2026');
      setPassengers(4);
      setLuggage(4);
      setDailyRateUsd(145);
      setAssignedDriver('Standby Chauffeur');
    }
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const saved: Vehicle = {
      id: editing?.id || `veh-${Date.now()}`,
      name: name.trim(),
      category,
      model: model.trim(),
      registration: registration.trim(),
      passengers,
      luggage,
      transmission: editing?.transmission || 'Automatic',
      fuel: editing?.fuel || 'Hybrid / Diesel',
      amenities: editing?.amenities || ['Climate Control', 'Chilled Water', '4G Wi-Fi'],
      dailyRateUsd,
      transferBaseUsd: editing?.transferBaseUsd ?? Math.round(dailyRateUsd * 0.45),
      image: editing?.image || IMAGES.fleetPradoBlack,
      gallery: editing?.gallery || [IMAGES.fleetPradoBlack],
      status: editing?.status || 'available',
      assignedDriver,
      insuranceValidUntil: editing?.insuranceValidUntil || 'Dec 2026',
      lastInspection: editing?.lastInspection || '100% Pass',
    };
    saveVehicle(saved);
    setModalOpen(false);
    showToast('Fleet Unit Saved', `${saved.name} (${saved.registration})`, 'success');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-tertiary">
            Vehicles &amp; Fleet Management
          </h1>
          <p className="text-sm text-on-surface-variant">
            Manage Ceylonix Drive sedans, SUVs, KDH vans, passenger capacities, and live dispatch availability.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openModal()}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-white hover:bg-tertiary shadow-cta-blue"
        >
          <Plus className="h-4 w-4" />
          <span>Add Fleet Vehicle</span>
        </button>
      </div>

      <SearchFilter
        search={search}
        onSearchChange={setSearch}
        placeholder="Search vehicle model or registration..."
        filters={[
          {
            label: 'Category',
            value: categoryFilter,
            onChange: setCategoryFilter,
            options: [
              { label: 'All Categories', value: 'all' },
              { label: 'Executive Sedan', value: 'Executive Sedan' },
              { label: 'Luxury SUV', value: 'Luxury SUV' },
              { label: 'Premium Van', value: 'Premium Van' },
              { label: 'VIP MPV', value: 'VIP MPV' },
            ],
          },
        ]}
        onReset={() => {
          setSearch('');
          setCategoryFilter('all');
        }}
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((v) => (
          <div key={v.id} className="overflow-hidden rounded-2xl bg-white card-surface flex flex-col justify-between">
            <div>
              <div className="relative aspect-[16/10] overflow-hidden">
                <SafeImage src={v.image} alt={v.name} className="h-full w-full object-cover" />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="rounded-full bg-tertiary/90 px-3 py-1 text-[10px] font-bold text-champagne">
                    {v.category}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <StatusBadge status={v.status} />
                </div>
              </div>

              <div className="p-5 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="font-serif text-xl font-semibold text-tertiary">{v.name}</h2>
                    <p className="text-xs text-outline">
                      {v.model} · <strong className="text-tertiary">{v.registration}</strong>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs font-semibold text-tertiary pt-1">
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-secondary" />
                    {v.passengers} Pax
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Briefcase className="h-3.5 w-3.5 text-secondary" />
                    {v.luggage} Bags
                  </span>
                  <span className="text-primary font-bold tabular-nums ml-auto">
                    {formatPrice(v.dailyRateUsd)}/day
                  </span>
                </div>

                <p className="text-xs text-on-surface-variant">
                  Assigned Chauffeur: <strong>{v.assignedDriver || 'Standby'}</strong>
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-soft-grey px-5 py-3 bg-surface">
              <select
                value={v.status}
                onChange={(e) => {
                  updateVehicleStatus(v.id, e.target.value as VehicleStatus);
                  showToast('Fleet Status Updated', `${v.name} → ${e.target.value}`, 'info');
                }}
                className="rounded-lg border border-outline-variant bg-white px-2.5 py-1.5 text-xs font-bold text-tertiary"
              >
                <option value="available">Available</option>
                <option value="en-route">En Route</option>
                <option value="reserved">Reserved</option>
                <option value="maintenance">Maintenance</option>
              </select>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => openModal(v)}
                  className="rounded-lg border border-outline-variant bg-white p-1.5 text-tertiary hover:bg-surface-container-low"
                  title="Edit Vehicle"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteId(v.id)}
                  className="rounded-lg border border-outline-variant bg-white p-1.5 text-error hover:bg-error-container/40"
                  title="Delete Vehicle"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Edit ${editing.name}` : 'Add Fleet Vehicle'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormField label="Vehicle Name" required>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="Category">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Vehicle['category'])}
                className={inputBaseClasses}
              >
                <option value="Executive Sedan">Executive Sedan</option>
                <option value="Luxury SUV">Luxury SUV</option>
                <option value="Premium Van">Premium Van</option>
                <option value="VIP MPV">VIP MPV</option>
              </select>
            </FormField>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormField label="Model / Trim">
              <input
                type="text"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="Registration Plate">
              <input
                type="text"
                value={registration}
                onChange={(e) => setRegistration(e.target.value)}
                className={inputBaseClasses}
              />
            </FormField>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <FormField label="Passengers">
              <input
                type="number"
                value={passengers}
                onChange={(e) => setPassengers(Number(e.target.value) || 1)}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="Luggage">
              <input
                type="number"
                value={luggage}
                onChange={(e) => setLuggage(Number(e.target.value) || 1)}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="Daily Rate ($)">
              <input
                type="number"
                value={dailyRateUsd}
                onChange={(e) => setDailyRateUsd(Number(e.target.value) || 0)}
                className={inputBaseClasses}
              />
            </FormField>
          </div>
          <FormField label="Primary Assigned Chauffeur">
            <input
              type="text"
              value={assignedDriver}
              onChange={(e) => setAssignedDriver(e.target.value)}
              className={inputBaseClasses}
            />
          </FormField>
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
              Save Vehicle
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmationDialog
        open={Boolean(deleteId)}
        onClose={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) {
            deleteVehicle(deleteId);
            showToast('Vehicle Removed', 'Removed from fleet registry.', 'info');
          }
        }}
        title="Remove Fleet Vehicle?"
        message="This removes the vehicle from active fleet dispatch."
        confirmLabel="Remove"
        destructive
      />
    </div>
  );
}
