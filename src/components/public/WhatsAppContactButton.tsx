'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { getWhatsAppUrl } from '@/lib/utils';

export function WhatsAppContactButton({
  message = 'Hello Ceylonix Drive, I would like assistance planning my Sri Lanka trip.',
}: {
  message?: string;
}) {
  const { siteContent } = useAdminStore();

  return (
    <a
      href={getWhatsAppUrl(message, siteContent.whatsappNumber)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Ceylonix Drive on WhatsApp"
      className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full bg-tertiary px-4 py-3 text-xs font-bold text-white shadow-modal ring-2 ring-champagne/60 hover:bg-primary transition-all hover:-translate-y-0.5 no-print"
    >
      <MessageCircle className="h-4 w-4 text-champagne" />
      <span className="hidden sm:inline">WhatsApp Direct</span>
    </a>
  );
}
