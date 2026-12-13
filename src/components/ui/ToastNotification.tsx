'use client';

import React from 'react';
import { CheckCircle2, Info, AlertTriangle, XCircle, X } from 'lucide-react';
import { useToast, type ToastVariant } from '@/context/ToastContext';
import { cn } from '@/lib/utils';

const VARIANT_STYLES: Record<ToastVariant, { icon: React.ReactNode; classes: string }> = {
  success: {
    icon: <CheckCircle2 className="h-5 w-5 text-[#1E7E34]" />,
    classes: 'border-[#1E7E34]/25 bg-white',
  },
  info: {
    icon: <Info className="h-5 w-5 text-primary-container" />,
    classes: 'border-primary-container/25 bg-white',
  },
  warning: {
    icon: <AlertTriangle className="h-5 w-5 text-secondary" />,
    classes: 'border-secondary/30 bg-white',
  },
  error: {
    icon: <XCircle className="h-5 w-5 text-error" />,
    classes: 'border-error/30 bg-white',
  },
};

export function ToastNotification() {
  const { toasts, dismissToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[100] flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0 no-print"
    >
      {toasts.map((toast) => {
        const style = VARIANT_STYLES[toast.variant];
        return (
          <div
            key={toast.id}
            className={cn(
              'flex items-start gap-3 rounded-xl border p-4 shadow-modal transition-all',
              style.classes
            )}
          >
            <div className="shrink-0 mt-0.5">{style.icon}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-tertiary">{toast.title}</p>
              {toast.description && (
                <p className="mt-0.5 text-xs text-on-surface-variant leading-relaxed">
                  {toast.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="rounded p-1 text-outline hover:bg-surface-container-low hover:text-on-surface"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
