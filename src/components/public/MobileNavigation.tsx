'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X, Phone, MessageCircle, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { CurrencySelector } from '@/components/ui/CurrencySelector';
import { useAdminStore } from '@/context/AdminStoreContext';
import { PUBLIC_NAV_LINKS } from './PublicHeader';
import { cn, getWhatsAppUrl } from '@/lib/utils';

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNavigation({ open, onClose }: MobileNavigationProps) {
  const pathname = usePathname();
  const { siteContent } = useAdminStore();

  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const prevPathnameRef = useRef(pathname);

  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      onCloseRef.current();
    }
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  if (!open) return null;

  const phoneHref = `tel:${siteContent.conciergePhone.replace(/\s+/g, '')}`;

  return (
    <div className="fixed inset-0 z-[70] lg:hidden flex justify-end bg-tertiary/50 backdrop-blur-sm">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 flex h-full w-full max-w-xs flex-col bg-white shadow-modal">
        <div className="flex items-center justify-between border-b border-outline-variant/50 px-5 py-4">
          <div onClick={onClose}>
            <BrandLogo href="/" size="sm" />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="rounded-lg p-2 text-outline hover:bg-surface-container-low"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
          {PUBLIC_NAV_LINKS.map((item) => {
            const active =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  'flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors',
                  active
                    ? 'bg-primary-fixed/50 text-primary'
                    : 'text-on-surface-variant hover:bg-surface-container-low hover:text-tertiary'
                )}
              >
                <span>{item.label}</span>
                {active && <span className="h-2 w-2 rounded-full bg-secondary" />}
              </Link>
            );
          })}
          <Link
            href="/faq"
            onClick={onClose}
            className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-on-surface-variant hover:bg-surface-container-low"
          >
            <span>FAQ &amp; Travel Guide</span>
          </Link>
        </nav>

        <div className="border-t border-outline-variant/50 p-5 space-y-4 bg-surface">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              Currency
            </span>
            <CurrencySelector compact />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={phoneHref}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-outline-variant bg-white px-3 py-2.5 text-xs font-semibold text-tertiary"
            >
              <Phone className="h-3.5 w-3.5 text-secondary" />
              Call Direct
            </a>
            <a
              href={getWhatsAppUrl(
                'Hello Ceylonix Drive, I would like to inquire about a Sri Lanka tour.',
                siteContent.whatsappNumber
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-secondary px-3 py-2.5 text-xs font-semibold text-white"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </a>
          </div>

          <Link
            href="/booking"
            onClick={onClose}
            className="flex w-full items-center justify-center rounded-lg bg-primary-container px-4 py-3 text-sm font-bold text-white shadow-cta-blue"
          >
            Book Private Journey
          </Link>

          <p className="flex items-center justify-center gap-1.5 text-[11px] text-outline">
            <ShieldCheck className="h-3.5 w-3.5 text-secondary" />
            SLTDA Licensed Owner-Driver
          </p>
        </div>
      </aside>
    </div>
  );
}
