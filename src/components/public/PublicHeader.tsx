'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { CurrencySelector } from '@/components/ui/CurrencySelector';
import { MobileNavigation } from './MobileNavigation';
import { cn } from '@/lib/utils';

export const TOURS_DROPDOWN_LINKS = [
  { label: 'Day Tours', href: '/day-tours', desc: 'Private single-day island excursions' },
  { label: 'Tour Packages', href: '/tour-packages', desc: 'Curated multi-day Sri Lanka circuits' },
  { label: 'Custom Tour Builder', href: '/customize-tour', desc: 'Plan your own itinerary & pace' },
  { label: 'Destinations', href: '/destinations', desc: 'Explore heritage, hills & beaches' },
];

export const PUBLIC_NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Day Tours', href: '/day-tours' },
  { label: 'Tour Packages', href: '/tour-packages' },
  { label: 'Custom Tour', href: '/customize-tour' },
  { label: 'Destinations', href: '/destinations' },
  { label: 'Transfers', href: '/airport-transfers' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'About Me', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export function PublicHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toursOpen, setToursOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleCloseMobile = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    setToursOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setToursOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setToursOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const toursActive =
    pathname.startsWith('/day-tours') ||
    pathname.startsWith('/tour-packages') ||
    pathname.startsWith('/customize-tour') ||
    pathname.startsWith('/destinations');

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 glass-nav no-print">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          <BrandLogo href="/" variant="light" subtitle="Sri Lanka Tours" size="md" />

          {/* Clean 4-item Luxury Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-8">
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setToursOpen(true)}
              onMouseLeave={() => setToursOpen(false)}
            >
              <button
                type="button"
                aria-expanded={toursOpen}
                onClick={() => setToursOpen((v) => !v)}
                className={cn(
                  'inline-flex items-center gap-1 text-[14px] whitespace-nowrap transition-colors py-1 border-b-2',
                  toursActive
                    ? 'border-secondary font-semibold text-primary'
                    : 'border-transparent font-medium text-on-surface-variant hover:text-primary'
                )}
              >
                <span>Tours</span>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 transition-transform duration-150',
                    toursOpen && 'rotate-180'
                  )}
                />
              </button>

              {toursOpen && (
                <div className="absolute left-0 top-full pt-2 w-72 z-50">
                  <div className="rounded-2xl bg-white border border-outline-variant/60 shadow-modal p-2 space-y-1">
                    {TOURS_DROPDOWN_LINKS.map((sub) => {
                      const subActive = pathname.startsWith(sub.href);
                      return (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setToursOpen(false)}
                          className={cn(
                            'block rounded-xl px-3.5 py-2.5 transition-colors',
                            subActive
                              ? 'bg-primary-fixed/45 text-primary'
                              : 'hover:bg-surface-container-low text-tertiary'
                          )}
                        >
                          <span className="block text-sm font-semibold">{sub.label}</span>
                          <span className="block text-[11px] text-on-surface-variant">
                            {sub.desc}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {[
              { label: 'Transfers', href: '/airport-transfers' },
              { label: 'Reviews', href: '/reviews' },
              { label: 'Contact', href: '/contact' },
            ].map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'text-[14px] whitespace-nowrap transition-colors py-1 border-b-2',
                    active
                      ? 'border-secondary font-semibold text-primary'
                      : 'border-transparent font-medium text-on-surface-variant hover:text-primary'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:block">
              <CurrencySelector compact />
            </div>

            <Link
              href="/booking"
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-primary-container px-5 py-2.5 text-sm font-semibold text-white shadow-cta-blue hover:bg-tertiary transition-all whitespace-nowrap"
            >
              Book Now
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-label="Open navigation menu"
              className="lg:hidden rounded-lg border border-outline-variant/60 bg-white p-2 text-tertiary hover:bg-surface-container-low transition-colors"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation open={mobileOpen} onClose={handleCloseMobile} />
    </>
  );
}
