'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AdminSidebar } from './AdminSidebar';
import { AdminHeader } from './AdminHeader';
import { useAdminStore } from '@/context/AdminStoreContext';
import { cn } from '@/lib/utils';

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { adminUser, authLoading } = useAdminStore();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!authLoading && !adminUser) {
      router.replace('/admin/login');
    }
  }, [authLoading, adminUser, router]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-soft-grey text-tertiary gap-3">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-primary/25 border-t-primary" />
        <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
          Verifying admin session...
        </p>
      </div>
    );
  }

  if (!adminUser) {
    return null;
  }

  return (
    <div className="min-h-screen bg-soft-grey text-on-surface">
      <AdminSidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((c) => !c)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div
        className={cn(
          'flex min-h-screen flex-col transition-all duration-200',
          collapsed ? 'lg:pl-20' : 'lg:pl-[280px]'
        )}
      >
        <AdminHeader onOpenMobileMenu={() => setMobileOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
