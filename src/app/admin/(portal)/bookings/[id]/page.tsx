'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { useAdminStore } from '@/context/AdminStoreContext';
import { BookingDetailsPanel } from '@/components/admin/BookingDetailsPanel';

export default function AdminBookingDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { bookings } = useAdminStore();

  const booking = bookings.find(
    (b) => b.id.toLowerCase() === id.toLowerCase()
  );

  if (!booking) {
    return (
      <div className="rounded-2xl bg-white p-10 card-surface text-center space-y-4">
        <h1 className="font-serif text-2xl font-semibold text-tertiary">
          Booking Not Found ({id})
        </h1>
        <Link
          href="/admin/bookings"
          className="inline-flex rounded-lg bg-primary px-5 py-2.5 text-xs font-bold text-white"
        >
          Return to Bookings Console
        </Link>
      </div>
    );
  }

  return <BookingDetailsPanel booking={booking} />;
}
