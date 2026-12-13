'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { useAdminStore } from '@/context/AdminStoreContext';
import { DayTourEditorForm } from '@/components/admin/DayTourEditorForm';

export default function AdminEditDayTourPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { dayTours } = useAdminStore();

  const tour = dayTours.find((t) => t.id === id || t.slug === id);

  if (!tour) {
    return (
      <div className="rounded-2xl bg-white p-10 card-surface text-center space-y-4">
        <h1 className="font-serif text-2xl font-semibold text-tertiary">Day Tour Not Found</h1>
        <Link
          href="/admin/day-tours"
          className="inline-flex rounded-lg bg-primary px-5 py-2.5 text-xs font-bold text-white"
        >
          Back to Day Tours
        </Link>
      </div>
    );
  }

  return <DayTourEditorForm existingTour={tour} />;
}
