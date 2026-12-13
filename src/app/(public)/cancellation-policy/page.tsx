import React from 'react';
import type { Metadata } from 'next';
import { LegalPageLayout } from '@/components/public/LegalPageLayout';

export const metadata: Metadata = {
  title: 'Cancellation and Refund Policy',
  description: 'Transparent cancellation windows, date-change flexibility, and refund terms.',
};

export default function CancellationPolicyPage() {
  return (
    <LegalPageLayout
      title="Cancellation and Refund Policy"
      subtitle="Travel plans evolve. We provide clear, guest-first amendment and refund policies across airport transfers, day excursions, and multi-day tours."
      effectiveDate="January 2026"
      sections={[
        {
          id: 'transfers',
          title: 'Airport Transfers & Day Tours',
          paragraphs: [
            'Airport VIP transfers and private day tours enjoy 100% free cancellation or rescheduling up to 24 hours prior to the scheduled pickup time.',
          ],
          bullets: [
            'Cancellations made more than 24 hours prior: 100% full refund.',
            'Flight delays or airline schedule shifts: Free automatic dispatch adjustment with zero penalty.',
            'Cancellations within 12–24 hours of dispatch: 50% refund or free date credit.',
          ],
        },
        {
          id: 'packages',
          title: 'Multi-Day Packages & Custom Circuits',
          paragraphs: [
            'For chauffeur-and-vehicle multi-day circuits, refunds follow the advance notice window below:',
          ],
          bullets: [
            '14+ days prior to arrival: Full refund of deposit (excluding non-refundable third-party hotel or train tickets if issued).',
            '7–13 days prior to arrival: 75% refund or 100% future travel credit valid for 12 months.',
            'Under 7 days prior to arrival: Case-by-case review prioritizing date postponement wherever possible.',
          ],
        },
        {
          id: 'processing',
          title: 'Refund Processing Timeline',
          paragraphs: [
            'Approved refunds are returned to the original payment method within 5–7 business days.',
          ],
        },
      ]}
    />
  );
}
