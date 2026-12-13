import { SiteContent, GlobalSettings } from '@/types';

export const INITIAL_SITE_CONTENT: SiteContent = {
  heroEyebrow: '4.9/5 Guest Rating • SLTDA Licensed Private Chauffeur-Guide',
  heroTitle: 'Discover the Magic of Sri Lanka',
  heroSubtitle: 'Private Tours. Direct With Your Owner-Driver.',
  heroDescription:
    'Travel Sri Lanka at your own pace in a private, air-conditioned vehicle with your dedicated owner-chauffeur — transparent pricing, airport meet & greet, and personal island care.',
  heroImageUrl: '/images/hero-sigiriya-dawn.jpg',
  driverName: 'Your Personal Chauffeur & Host',
  driverTitle: 'Owner & SLTDA Licensed Chauffeur-Guide',
  driverPhotoUrl: '/images/about-chauffeur-coastal.jpg',
  aboutHeadline: 'Personal Private Tours — Direct With Your Owner & Driver',
  aboutStory:
    'When you book with Ceylonix Drive, you communicate and travel directly with me — the owner and your personal chauffeur-guide. No call centers, no middlemen, and no surprise driver changes. From BIA airport arrival to misty tea-country passes and southern beaches, every mile is personally cared for.',
  aboutImageUrl: '/images/about-luxury-suv-tea-hills.jpg',
  conciergePhone: '+94 77 123 4567',
  whatsappNumber: '+94 77 123 4567',
  conciergeEmail: 'concierge@ceylonixdrive.com',
  colomboAddress: 'Colombo & Katunayake (BIA), Sri Lanka',
  airportCounter: 'Bandaranaike International Airport (BIA) Arrival Meet & Greet',
  footerBio:
    'Owner-operated private chauffeur tours and airport transfers in Sri Lanka. Travel directly with your licensed driver-guide for authentic hospitality and complete peace of mind.',
  copyrightText: '© 2026 Ceylonix Drive – Sri Lanka Tours. All rights reserved.',
  googleReviewsUrl: '',
  tripAdvisorUrl: '',
  seoTitleSuffix: 'Ceylonix Drive – Sri Lanka Tours',
  seoDescription:
    'Private owner-operated chauffeur tours, airport VIP transfers from BIA Katunayake, curated day excursions, and bespoke multi-day Sri Lanka itineraries.',
};

export const INITIAL_SETTINGS: GlobalSettings = {
  companyName: 'Ceylonix Drive – Sri Lanka Tours',
  sltdaRegNumber: 'SLTDA/SQA/TA/00842',
  defaultCurrency: 'USD',
  lkrRate: 315,
  eurRate: 0.92,
  tdlTaxPercent: 0,
  serviceChargePercent: 0,
  defaultDepositPercent: 30,
  slaAlertMinutes: 45,
  emailNotifications: true,
  whatsappAlerts: true,
  autoConfirmTransfers: false,
};
