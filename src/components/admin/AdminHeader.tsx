'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Menu,
  Search,
  Clock,
  Plus,
  Bell,
  ChevronDown,
  LogOut,
  ExternalLink,
} from 'lucide-react';
import { CurrencySelector } from '@/components/ui/CurrencySelector';
import { useAdminStore } from '@/context/AdminStoreContext';
import { formatAdminRoleLabel } from '@/services/apiClient';
import { IMAGES } from '@/data/images';
import { SafeImage } from '@/components/ui/SafeImage';

export function AdminHeader({ onOpenMobileMenu }: { onOpenMobileMenu: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    adminUser,
    logoutAdmin,
    bookings,
    adminNotifications,
    unreadNotificationsCount,
  } = useAdminStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateMenu, setShowCreateMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const pageLabel =
    pathname
      .replace('/admin/', '')
      .split('/')[0]
      .replace(/-/g, ' ')
      .replace(/\b\w/g, (l) => l.toUpperCase()) || 'Console';

  const searchMatches = searchQuery.trim()
    ? bookings
        .filter(
          (b) =>
            b.reference.toLowerCase().includes(searchQuery.toLowerCase()) ||
            b.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            b.serviceTitle.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 4)
    : [];

  return (
    <header className="sticky top-0 z-30 h-20 bg-white/95 backdrop-blur-xl border-b border-outline-variant/50 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 no-print">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open admin menu"
          className="lg:hidden rounded-lg border border-outline-variant/70 p-2 text-tertiary hover:bg-surface-container-low"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-outline">
          <span>Owner Console</span>
          <span>/</span>
          <span className="font-bold text-primary text-sm">{pageLabel}</span>
        </div>

        <div className="relative w-44 sm:w-64 lg:w-80">
          <Search className="h-4 w-4 text-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search bookings, PNR, guest..."
            className="w-full rounded-lg bg-surface-container-low pl-9 pr-3 py-2 text-xs sm:text-sm text-on-surface placeholder:text-outline focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-container/25 border border-transparent focus:border-primary-container/40"
          />
          {searchMatches.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-1.5 rounded-xl bg-white border border-outline-variant/60 shadow-modal overflow-hidden z-50">
              {searchMatches.map((b) => (
                <Link
                  key={b.id}
                  href={`/admin/bookings/${b.id}`}
                  onClick={() => setSearchQuery('')}
                  className="flex items-center justify-between px-3.5 py-2.5 text-xs hover:bg-surface-container-low border-b border-outline-variant/30 last:border-b-0"
                >
                  <div>
                    <p className="font-bold text-primary">{b.reference}</p>
                    <p className="text-on-surface-variant">{b.customerName}</p>
                  </div>
                  <span className="text-[11px] font-semibold text-secondary">{b.status}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
        <div className="hidden xl:flex items-center gap-1.5 rounded-lg bg-surface-container px-2.5 py-1.5 text-xs font-semibold text-tertiary">
          <Clock className="h-3.5 w-3.5 text-secondary" />
          <span>SLT (UTC+5:30)</span>
        </div>

        <div className="hidden sm:block">
          <CurrencySelector compact />
        </div>

        {/* Quick Create */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowCreateMenu((v) => !v);
              setShowProfileMenu(false);
              setShowNotifications(false);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-bold text-white hover:bg-tertiary transition-colors shadow-sm"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Create</span>
          </button>

          {showCreateMenu && (
            <div className="absolute right-0 mt-2 w-52 rounded-xl bg-white border border-outline-variant/60 shadow-modal py-1.5 z-50 text-xs">
              <Link
                href="/admin/quotations/create"
                onClick={() => setShowCreateMenu(false)}
                className="block px-4 py-2 font-semibold text-tertiary hover:bg-surface-container-low"
              >
                + New Travel Quotation
              </Link>
              <Link
                href="/admin/day-tours/create"
                onClick={() => setShowCreateMenu(false)}
                className="block px-4 py-2 font-semibold text-tertiary hover:bg-surface-container-low"
              >
                + New Day Tour
              </Link>
              <Link
                href="/admin/tour-packages/create"
                onClick={() => setShowCreateMenu(false)}
                className="block px-4 py-2 font-semibold text-tertiary hover:bg-surface-container-low"
              >
                + New Multi-Day Package
              </Link>
              <Link
                href="/admin/bookings"
                onClick={() => setShowCreateMenu(false)}
                className="block px-4 py-2 font-semibold text-tertiary hover:bg-surface-container-low"
              >
                + Manage Bookings
              </Link>
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowNotifications((v) => !v);
              setShowCreateMenu(false);
              setShowProfileMenu(false);
            }}
            aria-label="Notifications"
            className="relative rounded-lg p-2 text-on-surface-variant hover:bg-surface-container-low"
          >
            <Bell className="h-5 w-5" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-error text-[10px] font-bold text-white">
                {unreadNotificationsCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 rounded-xl bg-white border border-outline-variant/60 shadow-modal p-3 z-50 space-y-2 text-xs">
              <p className="font-bold text-tertiary border-b border-outline-variant/40 pb-2">
                Dispatch Alerts
              </p>
              {adminNotifications.length > 0 ? (
                adminNotifications.slice(0, 4).map((n) => (
                  <div key={n.id} className="rounded-lg bg-soft-grey p-2.5">
                    <p className="font-semibold text-tertiary">{n.title}</p>
                    <p className="text-on-surface-variant">{n.message}</p>
                  </div>
                ))
              ) : (
                <p className="text-outline py-2 text-center">No pending notifications.</p>
              )}
              <Link
                href="/admin/custom-requests"
                onClick={() => setShowNotifications(false)}
                className="block text-center font-bold text-primary hover:underline pt-1"
              >
                View All Requests →
              </Link>
            </div>
          )}
        </div>

        {/* Profile Menu */}
        <div className="relative pl-1 border-l border-outline-variant/50">
          <button
            type="button"
            onClick={() => {
              setShowProfileMenu((v) => !v);
              setShowCreateMenu(false);
              setShowNotifications(false);
            }}
            className="flex items-center gap-2.5 rounded-lg p-1 hover:bg-surface-container-low transition-colors"
          >
            <SafeImage
              src={IMAGES.conciergeLakshan}
              alt={adminUser?.name || 'Staff Profile'}
              fallbackTitle={(adminUser?.name || 'AD').slice(0, 2).toUpperCase()}
              className="h-8 w-8 rounded-full object-cover ring-2 ring-primary/20"
            />
            <div className="hidden 2xl:block text-left">
              <p className="text-xs font-bold text-tertiary leading-tight">
                {adminUser?.name || 'Administrator'}
              </p>
              <p className="text-[10px] text-outline">
                {adminUser ? formatAdminRoleLabel(adminUser.role) : 'Staff'}
              </p>
            </div>
            <ChevronDown className="h-4 w-4 text-outline hidden sm:block" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-56 rounded-xl bg-white border border-outline-variant/60 shadow-modal py-2 z-50 text-xs">
              <div className="px-4 py-2 border-b border-outline-variant/40">
                <p className="font-bold text-tertiary">{adminUser?.name || 'Administrator'}</p>
                <p className="text-outline truncate">{adminUser?.email || ''}</p>
              </div>
              <Link
                href="/"
                onClick={() => setShowProfileMenu(false)}
                className="flex items-center gap-2 px-4 py-2.5 font-semibold text-tertiary hover:bg-surface-container-low"
              >
                <ExternalLink className="h-3.5 w-3.5 text-primary" />
                <span>View Public Website</span>
              </Link>
              <Link
                href="/admin/settings"
                onClick={() => setShowProfileMenu(false)}
                className="block px-4 py-2 font-semibold text-tertiary hover:bg-surface-container-low"
              >
                Global Settings
              </Link>
              <button
                type="button"
                onClick={async () => {
                  await logoutAdmin();
                  setShowProfileMenu(false);
                  router.replace('/admin/login');
                }}
                className="flex w-full items-center gap-2 px-4 py-2.5 font-semibold text-error hover:bg-error-container/30"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
