'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, HelpCircle, MessageCircle } from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { FAQAccordion } from '@/components/public/FAQAccordion';
import { cn, getWhatsAppUrl } from '@/lib/utils';

export default function FAQPage() {
  const { faqs, siteContent } = useAdminStore();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const categories = ['all', ...Array.from(new Set(faqs.map((f) => f.category || 'General')))];

  const filtered = faqs.filter((f) => {
    const matchesCat = category === 'all' || f.category === category;
    const matchesQ =
      !search.trim() ||
      f.question.toLowerCase().includes(search.toLowerCase()) ||
      f.answer.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesQ;
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-10 space-y-10">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'FAQ' }]} />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary-fixed px-3 py-1 text-xs font-bold uppercase tracking-wider text-on-secondary-fixed">
          <HelpCircle className="h-3.5 w-3.5" />
          Guest Knowledge Base
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-tertiary">
          Frequently Asked Questions
        </h1>
        <p className="text-sm sm:text-base text-on-surface-variant">
          Everything you need to know about Sri Lanka private chauffeur tours, airport pickups, toll inclusions, and flexible bookings.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                'rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors',
                category === cat
                  ? 'bg-primary text-white'
                  : 'bg-white border border-outline-variant/60 text-on-surface-variant'
              )}
            >
              {cat === 'all' ? 'All Topics' : cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="h-4 w-4 text-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions..."
            className="w-full rounded-lg border border-outline-variant bg-white pl-9 pr-3 py-2 text-sm focus:border-primary-container focus:outline-none"
          />
        </div>
      </div>

      <FAQAccordion items={filtered} />

      <div className="rounded-2xl bg-tertiary p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="font-serif text-2xl font-semibold">Still have a specific question?</h2>
          <p className="mt-1 text-sm text-primary-fixed">
            Our Colombo concierge desk is available 24/7 via WhatsApp or email.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href={getWhatsAppUrl(
              'Hello Ceylonix Drive, I have a question about traveling in Sri Lanka.',
              siteContent.whatsappNumber
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-secondary px-5 py-3 text-xs font-bold text-white"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp Desk</span>
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-lg bg-white/15 px-5 py-3 text-xs font-bold text-white"
          >
            Contact Form
          </Link>
        </div>
      </div>
    </div>
  );
}
