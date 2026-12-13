import React from 'react';
import type { Metadata } from 'next';
import { LegalPageLayout } from '@/components/public/LegalPageLayout';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Ceylonix Drive collects, safeguards, and processes traveler data.',
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      subtitle="Ceylonix Drive Tours (Pvt) Ltd. is committed to protecting guest privacy across all online inquiries, chauffeur dispatches, and airport transfers."
      effectiveDate="January 2026"
      sections={[
        {
          id: 'collection',
          title: 'Information We Collect',
          paragraphs: [
            'When you submit a tour inquiry, airport transfer request, or custom itinerary blueprint, we collect only the details necessary to coordinate your private Sri Lanka journey.',
          ],
          bullets: [
            'Lead passenger name, email address, WhatsApp/phone number, and country of residence.',
            'Flight numbers and arrival/departure times for BIA Katunayake radar tracking.',
            'Dietary, accessibility, or accommodation preferences voluntarily shared for trip customization.',
          ],
        },
        {
          id: 'usage',
          title: 'How Your Information Is Used',
          paragraphs: [
            'Your contact and itinerary details are used exclusively to issue travel quotations, assign SLTDA-licensed chauffeurs, confirm boutique accommodation bookings when requested, and provide 24/7 dispatch support.',
            'We never sell, rent, or distribute guest data to third-party marketing brokers.',
          ],
        },
        {
          id: 'security',
          title: 'Data Security & Retention',
          paragraphs: [
            'Internal operational notes and guest dossiers are restricted to authorized Colombo dispatch personnel. Payment processing, when enabled, utilizes PCI-DSS compliant encrypted gateways.',
          ],
        },
        {
          id: 'rights',
          title: 'Your Privacy Rights',
          paragraphs: [
            'You may request access, correction, or deletion of your traveler profile at any time by writing to concierge@ceylonixdrive.com.',
          ],
        },
      ]}
    />
  );
}
