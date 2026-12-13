'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { useAdminStore } from '@/context/AdminStoreContext';
import { QuotationBuilder } from '@/components/admin/QuotationBuilder';

export default function AdminEditQuotationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { quotations } = useAdminStore();

  const quote = quotations.find((q) => q.id.toLowerCase() === id.toLowerCase());

  if (!quote) {
    return (
      <div className="rounded-2xl bg-white p-10 card-surface text-center space-y-4">
        <h1 className="font-serif text-2xl font-semibold text-tertiary">
          Quotation Not Found ({id})
        </h1>
        <Link
          href="/admin/quotations"
          className="inline-flex rounded-lg bg-primary px-5 py-2.5 text-xs font-bold text-white"
        >
          Back to Quotations
        </Link>
      </div>
    );
  }

  return <QuotationBuilder initialQuotation={quote} />;
}
