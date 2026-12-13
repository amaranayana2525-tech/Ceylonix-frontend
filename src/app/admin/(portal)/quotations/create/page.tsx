'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { QuotationBuilder } from '@/components/admin/QuotationBuilder';

function CreateQuotationInner() {
  const searchParams = useSearchParams();
  const fromBooking = searchParams.get('fromBooking') || undefined;
  const fromRequest = searchParams.get('fromRequest') || undefined;

  return (
    <QuotationBuilder
      prefillBookingId={fromBooking}
      prefillRequestId={fromRequest}
    />
  );
}

export default function AdminCreateQuotationPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-outline">Loading quotation builder...</div>}>
      <CreateQuotationInner />
    </Suspense>
  );
}
