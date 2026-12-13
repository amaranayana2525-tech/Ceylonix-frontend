'use client';

import React from 'react';
import { useCurrency } from '@/context/CurrencyContext';
import type { CurrencyCode } from '@/types';
import { cn } from '@/lib/utils';

const CURRENCIES: CurrencyCode[] = ['USD', 'LKR', 'EUR'];

export function CurrencySelector({ compact = false }: { compact?: boolean }) {
  const { currency, setCurrency } = useCurrency();

  return (
    <div
      role="group"
      aria-label="Currency selector"
      className="inline-flex items-center rounded-lg bg-surface-container-low p-1 border border-outline-variant/50"
    >
      {CURRENCIES.map((code) => {
        const active = currency === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setCurrency(code)}
            className={cn(
              'rounded-md px-2 py-1 text-xs font-semibold transition-all',
              active
                ? 'bg-white text-primary shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            )}
          >
            {compact ? code : code === 'USD' ? 'USD $' : code === 'LKR' ? 'LKR Rs' : 'EUR €'}
          </button>
        );
      })}
    </div>
  );
}
