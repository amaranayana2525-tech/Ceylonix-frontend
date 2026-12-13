'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, ShieldCheck, Star, Send } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useToast } from '@/context/ToastContext';

export function PublicFooter() {
  const { showToast } = useToast();
  const { siteContent, settings, dayTours, tourPackages } = useAdminStore();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Valid email required', 'Please enter a valid email address.', 'warning');
      return;
    }
    showToast(
      'Subscribed to Travel Dispatch',
      'Seasonal Sri Lanka route notes and private offers will be sent to your inbox.',
      'success'
    );
    setEmail('');
  };

  const publishedTours = dayTours.filter((t) => t.published).slice(0, 4);
  const publishedPackages = tourPackages.filter((p) => p.published).slice(0, 3);
  const phoneHref = `tel:${siteContent.conciergePhone.replace(/\s+/g, '')}`;

  return (
    <footer className="border-t border-outline-variant/60 bg-white no-print">
      {/* Newsletter Strip */}
      <div className="border-b border-outline-variant/40 bg-soft-grey">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div>
            <h3 className="font-serif text-xl font-semibold text-tertiary">
              Curated Sri Lanka Travel Notes
            </h3>
            <p className="mt-1 text-sm text-on-surface-variant">
              Seasonal route recommendations, scenic highland timings, and direct private tour availability.
            </p>
          </div>
          <form onSubmit={handleSubscribe} className="flex w-full max-w-md gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address for travel dispatch"
              className="flex-1 rounded-lg border border-outline-variant bg-white px-4 py-2.5 text-sm text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none focus:ring-2 focus:ring-primary-container/20"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-tertiary transition-colors shrink-0"
            >
              <span>Subscribe</span>
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-10">
        <div className="space-y-4">
          <BrandLogo href="/" variant="light" subtitle="Sri Lanka Tours" />
          <p className="text-sm leading-relaxed text-on-surface-variant">
            {siteContent.footerBio ||
              'Owner-operated private chauffeur tours and airport transfers in Sri Lanka. Travel directly with your licensed driver-guide.'}
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-outline-variant/70 bg-surface px-2.5 py-1 text-xs font-semibold text-tertiary">
              <ShieldCheck className="h-3.5 w-3.5 text-secondary" />
              SLTDA Licensed
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-outline-variant/70 bg-surface px-2.5 py-1 text-xs font-semibold text-tertiary">
              <Star className="h-3.5 w-3.5 fill-champagne text-champagne" />
              Direct Owner-Driver
            </span>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-tertiary mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2.5 text-sm text-on-surface-variant">
            <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li><Link href="/airport-transfers" className="hover:text-primary transition-colors">Airport Transfers</Link></li>
            <li><Link href="/day-tours" className="hover:text-primary transition-colors">Day Tours</Link></li>
            <li><Link href="/tour-packages" className="hover:text-primary transition-colors">Tour Packages</Link></li>
            <li><Link href="/customize-tour" className="hover:text-primary transition-colors">Custom Tour Builder</Link></li>
            <li><Link href="/reviews" className="hover:text-primary transition-colors">Guest Reviews</Link></li>
            <li><Link href="/about" className="hover:text-primary transition-colors">Meet Your Chauffeur</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-tertiary mb-4">
            Curated Journeys
          </h4>
          <ul className="space-y-2.5 text-sm text-on-surface-variant">
            {publishedTours.map((t) => (
              <li key={t.id}>
                <Link href={`/day-tours/${t.slug}`} className="hover:text-primary transition-colors">
                  {t.title}
                </Link>
              </li>
            ))}
            {publishedPackages.map((p) => (
              <li key={p.id}>
                <Link href={`/tour-packages/${p.slug}`} className="hover:text-primary transition-colors">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-tertiary mb-4">
            Direct Contact
          </h4>
          <ul className="space-y-3 text-sm text-on-surface-variant">
            <li className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
              <span>{siteContent.colomboAddress}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              <span>{siteContent.airportCounter}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-secondary shrink-0" />
              <a href={phoneHref} className="font-semibold text-tertiary hover:text-primary">
                {siteContent.conciergePhone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-secondary shrink-0" />
              <a href={`mailto:${siteContent.conciergeEmail}`} className="hover:text-primary">
                {siteContent.conciergeEmail}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal & Operations Bar */}
      <div className="border-t border-outline-variant/40 bg-surface">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-xs text-on-surface-variant sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
          <p>
            {siteContent.copyrightText || `© 2026 ${settings.companyName}. All rights reserved.`} •{' '}
            {settings.sltdaRegNumber}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/faq" className="hover:text-primary">FAQ</Link>
            <Link href="/privacy-policy" className="hover:text-primary">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-primary">Terms &amp; Conditions</Link>
            <Link href="/cancellation-policy" className="hover:text-primary">Cancellation Policy</Link>
            <Link href="/booking-policy" className="hover:text-primary">Booking Policy</Link>
            <Link href="/admin/login" className="font-semibold text-primary hover:underline">
              Owner Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
