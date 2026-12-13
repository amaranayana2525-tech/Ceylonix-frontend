import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { CurrencyCode } from '@/types';

/** Merge Tailwind CSS class names safely. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const CURRENCY_RATES: Record<CurrencyCode, number> = {
  USD: 1,
  LKR: 315,
  EUR: 0.92,
};

export const CURRENCY_META: Record<CurrencyCode, { symbol: string; label: string }> = {
  USD: { symbol: '$', label: 'USD $' },
  LKR: { symbol: 'Rs ', label: 'LKR Rs' },
  EUR: { symbol: '€', label: 'EUR €' },
};

/** Format a base USD amount into the selected display currency. */
export function formatCurrency(amountUsd: number, currency: CurrencyCode = 'USD'): string {
  const rate = CURRENCY_RATES[currency] ?? 1;
  const converted = Math.round(amountUsd * rate);
  const symbol = CURRENCY_META[currency].symbol;
  return `${symbol}${converted.toLocaleString('en-US')}`;
}

/** Generate a consistent booking or quotation reference ID. */
export function generateReference(prefix: 'CD' | 'Q' | 'CR'): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-2026-${num}`;
}

/** Convert a display title into a clean URL slug. */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/** Build a WhatsApp direct concierge URL with a pre-filled message. */
export function getWhatsAppUrl(message: string, phoneOverride?: string): string {
  const raw = phoneOverride || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '94771234567';
  const digits = raw.replace(/\D/g, '') || '94771234567';
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
