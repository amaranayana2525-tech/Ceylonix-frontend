'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { CurrencyCode } from '@/types';
import { formatCurrency } from '@/lib/utils';

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  formatPrice: (amountUsd: number) => string;
}

const CurrencyContext = createContext<CurrencyContextValue | undefined>(undefined);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>('USD');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('ceylonix_currency') as CurrencyCode | null;
      if (saved === 'USD' || saved === 'LKR' || saved === 'EUR') {
        setCurrencyState(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setCurrency = useCallback((code: CurrencyCode) => {
    setCurrencyState(code);
    try {
      window.localStorage.setItem('ceylonix_currency', code);
    } catch {
      // ignore storage errors
    }
  }, []);

  const formatPrice = useCallback(
    (amountUsd: number) => formatCurrency(amountUsd, currency),
    [currency]
  );

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, formatPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error('useCurrency must be used within CurrencyProvider');
  }
  return ctx;
}
