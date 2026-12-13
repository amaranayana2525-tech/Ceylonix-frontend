'use client';

import React, { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useToast } from '@/context/ToastContext';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { FormField, inputBaseClasses } from '@/components/ui/FormField';
import { ApiError, isBackendConfigured, API_BASE_URL } from '@/services/apiClient';
import type { CurrencyCode } from '@/types';

export default function AdminSettingsPage() {
  const { settings, updateSettings } = useAdminStore();
  const { showToast } = useToast();
  const [form, setForm] = useState(settings);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateSettings(form);
      showToast('Global Settings Updated', 'Settings saved to Neon PostgreSQL.', 'success');
    } catch (err) {
      showToast(
        'Save Failed',
        err instanceof ApiError ? err.message : 'Unable to save settings.',
        'error'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-tertiary">
            System &amp; Global Settings
          </h1>
          <p className="text-sm text-on-surface-variant">
            Manage Ceylonix Drive brand identity, currency rates, quotation tax rules, and backend readiness.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-5 py-2.5 text-xs font-bold text-white hover:bg-tertiary shadow-cta-blue disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          <span>{saving ? 'Saving...' : 'Save Settings'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-2xl bg-white p-6 card-surface space-y-4">
            <h2 className="font-serif text-xl font-semibold text-tertiary">
              Company &amp; Accreditation
            </h2>
            <div className="flex items-center gap-4 rounded-xl bg-soft-grey p-4">
              <BrandLogo href="" variant="light" subtitle="Official Brand Asset" size="lg" />
              <p className="text-xs text-on-surface-variant">
                Original Ceylonix Drive circular emblem preserved without modification (`/images/ceylonix-logo.png`).
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Registered Company Name">
                <input
                  type="text"
                  value={form.companyName}
                  onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                  className={inputBaseClasses}
                />
              </FormField>
              <FormField label="SLTDA Registration Number">
                <input
                  type="text"
                  value={form.sltdaRegNumber}
                  onChange={(e) => setForm({ ...form, sltdaRegNumber: e.target.value })}
                  className={inputBaseClasses}
                />
              </FormField>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 card-surface space-y-4">
            <h2 className="font-serif text-xl font-semibold text-tertiary">
              Currency &amp; Quotation Tax Rules
            </h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              <FormField label="Default Currency">
                <select
                  value={form.defaultCurrency}
                  onChange={(e) =>
                    setForm({ ...form, defaultCurrency: e.target.value as CurrencyCode })
                  }
                  className={inputBaseClasses}
                >
                  <option value="USD">USD ($)</option>
                  <option value="LKR">LKR (Rs)</option>
                  <option value="EUR">EUR (€)</option>
                </select>
              </FormField>
              <FormField label="USD → LKR Rate">
                <input
                  type="number"
                  value={form.lkrRate}
                  onChange={(e) => setForm({ ...form, lkrRate: Number(e.target.value) || 315 })}
                  className={inputBaseClasses}
                />
              </FormField>
              <FormField label="USD → EUR Rate">
                <input
                  type="number"
                  step="0.01"
                  value={form.eurRate}
                  onChange={(e) => setForm({ ...form, eurRate: Number(e.target.value) || 0.92 })}
                  className={inputBaseClasses}
                />
              </FormField>
              <FormField label="TDL Tax (%)">
                <input
                  type="number"
                  value={form.tdlTaxPercent}
                  onChange={(e) => setForm({ ...form, tdlTaxPercent: Number(e.target.value) || 0 })}
                  className={inputBaseClasses}
                />
              </FormField>
              <FormField label="Service Charge (%)">
                <input
                  type="number"
                  value={form.serviceChargePercent}
                  onChange={(e) =>
                    setForm({ ...form, serviceChargePercent: Number(e.target.value) || 0 })
                  }
                  className={inputBaseClasses}
                />
              </FormField>
              <FormField label="Default Deposit (%)">
                <input
                  type="number"
                  value={form.defaultDepositPercent}
                  onChange={(e) =>
                    setForm({ ...form, defaultDepositPercent: Number(e.target.value) || 30 })
                  }
                  className={inputBaseClasses}
                />
              </FormField>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl bg-white p-6 card-surface space-y-3">
            <h3 className="font-serif text-lg font-semibold text-tertiary">
              Dispatch Automation
            </h3>
            <label className="flex items-center justify-between text-xs font-semibold text-tertiary cursor-pointer py-1">
              <span>Email Inquiry Alerts</span>
              <input
                type="checkbox"
                checked={form.emailNotifications}
                onChange={(e) => setForm({ ...form, emailNotifications: e.target.checked })}
              />
            </label>
            <label className="flex items-center justify-between text-xs font-semibold text-tertiary cursor-pointer py-1">
              <span>WhatsApp SLA Escalations</span>
              <input
                type="checkbox"
                checked={form.whatsappAlerts}
                onChange={(e) => setForm({ ...form, whatsappAlerts: e.target.checked })}
              />
            </label>
            <label className="flex items-center justify-between text-xs font-semibold text-tertiary cursor-pointer py-1">
              <span>Auto-Confirm Airport Transfers</span>
              <input
                type="checkbox"
                checked={form.autoConfirmTransfers}
                onChange={(e) => setForm({ ...form, autoConfirmTransfers: e.target.checked })}
              />
            </label>
          </div>

          <div className="rounded-2xl bg-tertiary p-6 text-white space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-champagne">
              API Integration Status
            </span>
            <p className="text-sm font-bold">
              {isBackendConfigured() ? 'Backend Configured' : 'Demo Mock Mode Active'}
            </p>
            <p className="text-xs text-primary-fixed break-all">
              NEXT_PUBLIC_API_BASE_URL: {API_BASE_URL || 'Not set (using local structured data)'}
            </p>
          </div>
        </div>
      </div>
    </form>
  );
}
