import React from 'react';
import type { Metadata } from 'next';
import { LegalPageLayout } from '@/components/public/LegalPageLayout';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: 'Service terms governing Ceylonix Drive private tours and airport transfers in Sri Lanka.',
};

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms and Conditions"
      subtitle="Standard terms of service for private chauffeur-driven tours, airport transfers, and tailor-made holidays operated by Ceylonix Drive Tours (Pvt) Ltd."
      effectiveDate="January 2026"
      sections={[
        {
          id: 'scope',
          title: 'Scope of Private Mobility Services',
          paragraphs: [
            'All Ceylonix Drive vehicles are provided on a 100% private basis with an English-speaking, SLTDA-accredited chauffeur-guide unless otherwise specified in writing.',
          ],
        },
        {
          id: 'inclusions',
          title: 'Standard Inclusions & Expressway Tolls',
          paragraphs: [
            'Quoted rates include fuel, Southern/Katunayake/Central Expressway tolls, site parking fees, and chauffeur accommodation and meals.',
          ],
          bullets: [
            'Monument tickets, national park safari jeeps, and scenic train passes are itemized separately unless included in an official quotation.',
            'Standard daily chauffeur touring runs up to 10–12 hours with flexible start times.',
          ],
        },
        {
          id: 'safety',
          title: 'Safety, Conduct & Force Majeure',
          paragraphs: [
            'For passenger comfort and vehicle preservation, smoking is prohibited inside all fleet cabins. In the event of severe weather or highland road closures, your chauffeur and dispatch desk will arrange the safest alternative route.',
          ],
        },
        {
          id: 'governing',
          title: 'Governing Law',
          paragraphs: [
            'These terms are governed by the laws of the Democratic Socialist Republic of Sri Lanka.',
          ],
        },
      ]}
    />
  );
}
