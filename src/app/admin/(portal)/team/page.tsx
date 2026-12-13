'use client';

import React, { useState } from 'react';
import { Plus, ShieldCheck, CheckCircle2, Mail } from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useToast } from '@/context/ToastContext';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Modal } from '@/components/ui/Modal';
import { FormField, inputBaseClasses } from '@/components/ui/FormField';
import {
  ApiError,
  formatAdminRoleLabel,
  type BackendAdminRole,
  type BackendUserStatus,
} from '@/services/apiClient';

const PERMISSIONS_MATRIX = [
  {
    role: 'Super Admin (SUPER_ADMIN)',
    bookings: true,
    quotes: true,
    catalog: true,
    fleet: true,
    settings: true,
    superAdminManage: true,
  },
  {
    role: 'Administrator (ADMINISTRATOR)',
    bookings: true,
    quotes: true,
    catalog: true,
    fleet: true,
    settings: true,
    superAdminManage: false,
  },
  {
    role: 'Booking Manager (BOOKING_MANAGER)',
    bookings: true,
    quotes: true,
    catalog: false,
    fleet: true,
    settings: false,
    superAdminManage: false,
  },
  {
    role: 'Content Manager (CONTENT_MANAGER)',
    bookings: false,
    quotes: false,
    catalog: true,
    fleet: false,
    settings: false,
    superAdminManage: false,
  },
];

export default function AdminTeamPage() {
  const {
    adminUser,
    backendUsers,
    createBackendUser,
    updateBackendUserRole,
    updateBackendUserStatus,
  } = useAdminStore();
  const { showToast } = useToast();

  const [modalOpen, setModalOpen] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<BackendAdminRole>('BOOKING_MANAGER');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const canManageUsers =
    adminUser?.role === 'SUPER_ADMIN' || adminUser?.role === 'ADMINISTRATOR';
  const isSuperAdmin = adminUser?.role === 'SUPER_ADMIN';

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || password.length < 10) {
      setFormError('Full name, valid email, and a password of at least 10 characters are required.');
      return;
    }

    setFormError('');
    setSubmitting(true);
    try {
      const created = await createBackendUser({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        password,
        role,
      });
      setModalOpen(false);
      setFullName('');
      setEmail('');
      setPhone('');
      setPassword('');
      setRole('BOOKING_MANAGER');
      showToast(
        'Staff Account Created',
        `${created.fullName} added as ${formatAdminRoleLabel(created.role)}.`,
        'success'
      );
    } catch (err) {
      setFormError(err instanceof ApiError ? err.message : 'Failed to create staff user.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRoleChange = async (id: string, nextRole: BackendAdminRole) => {
    try {
      const updated = await updateBackendUserRole(id, nextRole);
      showToast(
        'Role Updated',
        `${updated.fullName} → ${formatAdminRoleLabel(updated.role)}`,
        'info'
      );
    } catch (err) {
      showToast(
        'Role Update Failed',
        err instanceof ApiError ? err.message : 'Unable to update role.',
        'error'
      );
    }
  };

  const handleToggleStatus = async (id: string, current: BackendUserStatus, name: string) => {
    const next: BackendUserStatus = current === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    try {
      await updateBackendUserStatus(id, next);
      showToast('Account Status Updated', `${name} → ${next}`, 'info');
    } catch (err) {
      showToast(
        'Status Update Failed',
        err instanceof ApiError ? err.message : 'Unable to update user status.',
        'error'
      );
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-tertiary">
            Team &amp; Permissions Management
          </h1>
          <p className="text-sm text-on-surface-variant">
            Manage authenticated staff accounts, RBAC roles, and access status in Neon PostgreSQL.
          </p>
        </div>
        {canManageUsers && (
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-white hover:bg-tertiary shadow-cta-blue"
          >
            <Plus className="h-4 w-4" />
            <span>Create Staff Account</span>
          </button>
        )}
      </div>

      {!canManageUsers && (
        <div className="rounded-xl bg-secondary-fixed/40 border border-secondary/30 p-4 text-xs text-tertiary">
          Your current role (<strong>{adminUser ? formatAdminRoleLabel(adminUser.role) : ''}</strong>) does not include <code>users:manage</code> permission. Contact a Super Admin or Administrator to manage staff accounts.
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {backendUsers.map((member) => {
          const isSelf = member.id === adminUser?.id;
          const targetIsSuperAdmin = member.role === 'SUPER_ADMIN';
          const disableRoleEdit = !canManageUsers || (targetIsSuperAdmin && !isSuperAdmin);
          const initials = member.fullName
            .split(' ')
            .map((p) => p[0])
            .join('')
            .slice(0, 2)
            .toUpperCase();

          return (
            <div key={member.id} className="rounded-2xl bg-white p-5 card-surface space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary ring-2 ring-primary/15">
                    {initials || 'AD'}
                  </div>
                  <div>
                    <h2 className="font-serif text-lg font-semibold text-tertiary">
                      {member.fullName}
                    </h2>
                    <p className="text-xs font-bold text-secondary flex items-center gap-1">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {formatAdminRoleLabel(member.role)}
                    </p>
                  </div>
                </div>
                <StatusBadge
                  status={member.status === 'ACTIVE' ? 'active' : member.status.toLowerCase()}
                />
              </div>

              <div className="rounded-xl bg-surface p-3 text-xs space-y-1">
                <p className="text-tertiary font-medium flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-primary" />
                  {member.email}
                </p>
                {member.phone && <p className="text-on-surface-variant">{member.phone}</p>}
                <p className="text-[11px] text-outline">
                  Last login:{' '}
                  {member.lastLoginAt
                    ? new Date(member.lastLoginAt).toLocaleString()
                    : 'Never logged in'}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1 text-xs">
                <select
                  aria-label={`Role for ${member.fullName}`}
                  value={member.role}
                  disabled={disableRoleEdit}
                  onChange={(e) => handleRoleChange(member.id, e.target.value as BackendAdminRole)}
                  className="rounded-lg border border-outline-variant/70 bg-surface px-2.5 py-1.5 text-xs font-semibold text-tertiary disabled:opacity-60"
                >
                  {(isSuperAdmin || targetIsSuperAdmin) && (
                    <option value="SUPER_ADMIN">Super Admin</option>
                  )}
                  <option value="ADMINISTRATOR">Administrator</option>
                  <option value="BOOKING_MANAGER">Booking Manager</option>
                  <option value="CONTENT_MANAGER">Content Manager</option>
                </select>

                <button
                  type="button"
                  disabled={!canManageUsers || isSelf}
                  onClick={() => handleToggleStatus(member.id, member.status, member.fullName)}
                  className="font-bold text-primary hover:underline disabled:opacity-40 disabled:no-underline"
                >
                  {member.status === 'ACTIVE' ? 'Deactivate' : 'Activate'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Role Permissions Matrix */}
      <div className="rounded-2xl bg-white p-6 card-surface space-y-4">
        <h2 className="font-serif text-xl font-semibold text-tertiary">
          Role Access &amp; Permissions Matrix (Backend RBAC)
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left border-collapse text-xs">
            <thead>
              <tr className="bg-soft-grey text-[10px] font-bold uppercase tracking-wider text-tertiary/75">
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3 text-center">Bookings</th>
                <th className="px-4 py-3 text-center">Quotations</th>
                <th className="px-4 py-3 text-center">Catalog &amp; CMS</th>
                <th className="px-4 py-3 text-center">Fleet Write</th>
                <th className="px-4 py-3 text-center">Users &amp; Settings</th>
                <th className="px-4 py-3 text-center">Manage Super Admins</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-soft-grey">
              {PERMISSIONS_MATRIX.map((row) => (
                <tr key={row.role}>
                  <td className="px-4 py-3 font-bold text-tertiary">{row.role}</td>
                  {[
                    row.bookings,
                    row.quotes,
                    row.catalog,
                    row.fleet,
                    row.settings,
                    row.superAdminManage,
                  ].map((allowed, idx) => (
                    <td key={idx} className="px-4 py-3 text-center">
                      {allowed ? (
                        <CheckCircle2 className="h-4 w-4 text-[#1E7E34] mx-auto" />
                      ) : (
                        <span className="text-outline-variant">—</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create Admin Staff Account">
        <form onSubmit={handleCreateUser} className="space-y-4">
          <FormField label="Full Name" required>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className={inputBaseClasses}
            />
          </FormField>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormField label="Corporate Email" required>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="Mobile Number">
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={inputBaseClasses}
              />
            </FormField>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormField label="Password (min 10 chars)" required>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="StrongPass@2026"
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="Assigned Role">
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as BackendAdminRole)}
                className={inputBaseClasses}
              >
                {isSuperAdmin && <option value="SUPER_ADMIN">Super Admin</option>}
                <option value="ADMINISTRATOR">Administrator</option>
                <option value="BOOKING_MANAGER">Booking Manager</option>
                <option value="CONTENT_MANAGER">Content Manager</option>
              </select>
            </FormField>
          </div>

          {formError && (
            <p className="text-xs font-semibold text-error">{formError}</p>
          )}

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
              disabled={submitting}
              className="rounded-lg bg-primary px-5 py-2 text-xs font-bold text-white disabled:opacity-60"
            >
              {submitting ? 'Creating...' : 'Create Account'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
