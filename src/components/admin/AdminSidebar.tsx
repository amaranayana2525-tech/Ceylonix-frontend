'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  BookOpenCheck,
  FileSpreadsheet,
  CalendarClock,
  Compass,
  Luggage,
  PlaneLanding,
  Car,
  CalendarDays,
  Users,
  Star,
  Image as ImageIcon,
  Globe,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  Phone,
  X,
} from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { useAdminStore } from '@/context/AdminStoreContext';
import { cn } from '@/lib/utils';

const NAV_GROUPS = [
  {
    title: 'Operations',
    items: [
      { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
      { label: 'Bookings', href: '/admin/bookings', icon: BookOpenCheck },
      { label: 'Custom Requests', href: '/admin/custom-requests', icon: CalendarClock },
      { label: 'Quotations', href: '/admin/quotations', icon: FileSpreadsheet },
      { label: 'My Calendar', href: '/admin/calendar', icon: CalendarDays },
    ],
  },
  {
    title: 'Website & Catalog',
    items: [
      { label: 'Website Editor', href: '/admin/content', icon: Globe },
      { label: 'Day Tours', href: '/admin/day-tours', icon: Compass },
      { label: 'Tour Packages', href: '/admin/tour-packages', icon: Luggage },
      { label: 'Airport Transfers', href: '/admin/transfers', icon: PlaneLanding },
      { label: 'My Vehicle', href: '/admin/vehicles', icon: Car },
      { label: 'Media Library', href: '/admin/media', icon: ImageIcon },
    ],
  },
  {
    title: 'Guests & Settings',
    items: [
      { label: 'Guest Reviews', href: '/admin/reviews', icon: Star },
      { label: 'Customers', href: '/admin/customers', icon: Users },
      { label: 'Settings', href: '/admin/settings', icon: Settings },
    ],
  },
];

interface AdminSidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function AdminSidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const { siteContent } = useAdminStore();

  const sidebarContent = (
    <div className="flex h-full flex-col bg-tertiary text-white">
      <div className="flex h-20 items-center justify-between border-b border-white/10 px-4 bg-primary/25 shrink-0">
        <BrandLogo
          href="/admin/dashboard"
          variant="dark"
          subtitle="Owner Console"
          size="sm"
          compact={collapsed}
        />

        <button
          type="button"
          onClick={onToggleCollapse}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="hidden lg:inline-flex rounded-lg p-1.5 text-on-tertiary-container hover:bg-tertiary-container hover:text-white transition-colors"
        >
          {collapsed ? (
            <PanelLeftOpen className="h-5 w-5" />
          ) : (
            <PanelLeftClose className="h-5 w-5" />
          )}
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close sidebar"
          className="lg:hidden rounded-lg p-1.5 text-on-tertiary-container hover:bg-tertiary-container hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5 no-scrollbar">
        {NAV_GROUPS.map((group) => (
          <div key={group.title} className="space-y-1">
            {!collapsed && (
              <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-on-tertiary-container/80">
                {group.title}
              </p>
            )}
            {group.items.map((item) => {
              const Icon = item.icon;
              const active =
                pathname === item.href ||
                (item.href !== '/admin/dashboard' && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onCloseMobile}
                  title={collapsed ? item.label : undefined}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all',
                    active
                      ? 'bg-primary-container text-white font-semibold shadow-sm'
                      : 'text-on-tertiary-container hover:bg-tertiary-container hover:text-white',
                    collapsed && 'justify-center px-2'
                  )}
                >
                  {active && (
                    <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r bg-champagne" />
                  )}
                  <Icon className="h-[18px] w-[18px] shrink-0" />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </Link>
              );
            })}
          </div>
        ))}
      </div>

      {!collapsed && (
        <div className="border-t border-white/10 p-4 bg-primary/15 shrink-0">
          <div className="rounded-xl bg-tertiary-container/75 p-3 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-on-tertiary-container">
                Owner &amp; Chauffeur
              </span>
              <span className="h-2 w-2 rounded-full bg-secondary-container" />
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <Phone className="h-4 w-4 text-champagne" />
              <span>{siteContent.conciergePhone}</span>
            </div>
            <p className="text-[11px] text-on-tertiary-container truncate">
              {siteContent.driverName || 'Ceylonix Drive Owner'}
            </p>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Rail */}
      <aside
        className={cn(
          'hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:block transition-all duration-200 no-print',
          collapsed ? 'w-20' : 'w-[280px]'
        )}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex no-print">
          <div
            className="fixed inset-0 bg-tertiary/55 backdrop-blur-sm"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full shadow-modal">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
