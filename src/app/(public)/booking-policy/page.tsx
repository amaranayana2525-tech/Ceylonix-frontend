import React from 'react';
import type { Metadata } from 'next';
import { LegalPageLayout } from '@/components/public/LegalPageLayout';

export const metadata: Metadata = {
  title: 'Booking Policy & Reservation Guidelines',
  description: 'Deposit rules, quotation validity, and airport pickup procedures.',
};

export default function BookingPolicyPage() {
  return (
    <LegalPageLayout
      title="Booking Policy & Reservation Guidelines"
      subtitle="Clear reservation standards from initial quotation through BIA airport arrival and final departure."
      effectiveDate="January 2026"
      sections={[
        {
          id: 'quotations',
          title: 'Quotation Validity & Currency',
          paragraphs: [
            'All official quotations issued by Ceylonix Drive remain valid for 7 calendar days unless otherwise stated for peak seasonal dates (December–January and July–August).',
          ],
        },
        {
          id: 'deposits',
          title: 'Confirmation Deposits & Balance',
          paragraphs: [
            'A standard 30% commitment deposit secures your dedicated vehicle and senior chauffeur-guide for multi-day circuits. The remaining 70% balance is payable upon arrival or Day 1 departure.',
          ],
        },
        {
          id: 'airport-wait',
          title: 'BIA Airport Waiting Time & Meet Protocol',
          paragraphs: [
            'Every international arrival includes 60 minutes of complimentary waiting time starting from actual aircraft touchdown—not scheduled arrival time.',
          ],
        },
      ]}
    />
  );
}
