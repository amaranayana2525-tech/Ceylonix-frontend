'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { useAdminStore } from '@/context/AdminStoreContext';
import { PackageEditorForm } from '@/components/admin/PackageEditorForm';

export default function AdminEditTourPackagePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { tourPackages } = useAdminStore();

  const pkg = tourPackages.find((p) => p.id === id || p.slug === id);

  if (!pkg) {
    return (
      <div className="rounded-2xl bg-white p-10 card-surface text-center space-y-4">
        <h1 className="font-serif text-2xl font-semibold text-tertiary">Package Not Found</h1>
        <Link
          href="/admin/tour-packages"
          className="inline-flex rounded-lg bg-primary px-5 py-2.5 text-xs font-bold text-white"
        >
          Back to Tour Packages
        </Link>
      </div>
    );
  }

  return <PackageEditorForm existingPackage={pkg} />;
}
