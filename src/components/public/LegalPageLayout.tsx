import React from 'react';
import Link from 'next/link';
import { ShieldCheck, FileText, Phone } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

export interface LegalSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

interface LegalPageLayoutProps {
  title: string;
  subtitle: string;
  effectiveDate: string;
  sections: LegalSection[];
}

export function LegalPageLayout({
  title,
  subtitle,
  effectiveDate,
  sections,
}: LegalPageLayoutProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10 space-y-8">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: title }]} />

      <div className="rounded-2xl bg-tertiary p-8 sm:p-10 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-champagne">
            <FileText className="h-3.5 w-3.5" />
            Effective {effectiveDate} · SLTDA Accredited Operator
          </span>
          <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold">{title}</h1>
          <p className="mt-2 text-sm sm:text-base text-primary-fixed leading-relaxed">
            {subtitle}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <div className="rounded-2xl card-surface p-5 lg:sticky lg:top-24 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-outline">
              Document Index
            </h2>
            <nav className="space-y-1.5">
              {sections.map((sec, idx) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-colors"
                >
                  {idx + 1}. {sec.title}
                </a>
              ))}
            </nav>

            <div className="rounded-xl bg-soft-grey p-4 space-y-2 border-t border-outline-variant/40">
              <p className="flex items-center gap-1.5 text-xs font-bold text-tertiary">
                <ShieldCheck className="h-4 w-4 text-secondary" />
                Need Clarification?
              </p>
              <p className="text-xs text-on-surface-variant">
                Contact our Colombo legal &amp; reservations desk before confirming your journey.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
              >
                <Phone className="h-3.5 w-3.5" />
                Contact Concierge Desk
              </Link>
            </div>
          </div>
        </aside>

        <div className="lg:col-span-8 space-y-6">
          {sections.map((sec, idx) => (
            <section
              key={sec.id}
              id={sec.id}
              className="rounded-2xl card-surface p-6 sm:p-8 scroll-mt-24 space-y-3"
            >
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-tertiary">
                {idx + 1}. {sec.title}
              </h2>
              {sec.paragraphs.map((p, i) => (
                <p key={i} className="text-sm leading-relaxed text-on-surface-variant">
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-on-surface-variant">
                  {sec.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
