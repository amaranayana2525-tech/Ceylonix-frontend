import React from 'react';
import { PublicHeader } from '@/components/public/PublicHeader';
import { PublicFooter } from '@/components/public/PublicFooter';
import { WhatsAppContactButton } from '@/components/public/WhatsAppContactButton';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <PublicHeader />
      <main className="flex-1 pt-20">{children}</main>
      <PublicFooter />
      <WhatsAppContactButton />
    </div>
  );
}
