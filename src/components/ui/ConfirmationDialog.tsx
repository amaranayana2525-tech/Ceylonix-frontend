'use client';

import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { Modal } from './Modal';

interface ConfirmationDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmLabel?: string;
  destructive?: boolean;
}

export function ConfirmationDialog({
  open,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = 'Confirm',
  destructive = false,
}: ConfirmationDialogProps) {
  return (
    <Modal open={open} onClose={onClose} title={title} maxWidthClass="max-w-md">
      <div className="flex items-start gap-3">
        <div
          className={
            destructive
              ? 'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-error-container text-error'
              : 'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary-fixed text-secondary-dark'
          }
        >
          <AlertTriangle className="h-5 w-5" />
        </div>
        <p className="text-sm text-on-surface-variant leading-relaxed">{message}</p>
      </div>
      <div className="mt-6 flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border border-outline-variant px-4 py-2 text-sm font-semibold text-tertiary hover:bg-surface-container-low transition-colors"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => {
            onConfirm();
            onClose();
          }}
          className={
            destructive
              ? 'rounded-lg bg-error px-4 py-2 text-sm font-semibold text-white hover:bg-error/90 transition-colors'
              : 'rounded-lg bg-primary-container px-4 py-2 text-sm font-semibold text-white hover:bg-tertiary transition-colors'
          }
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
