export type CurrencyCode = 'USD' | 'LKR' | 'EUR';

export interface ItineraryStep {
  time?: string;
  day?: number;
  title: string;
  location?: string;
  route?: string;
  distance?: string;
  overnight?: string;
  description: string;
  highlights?: string[];
  tip?: string;
  optionalUpgrade?: string;
}

export interface TourAddon {
  id: string;
  name: string;
  priceUsd: number;
  duration: string;
  description: string;
  badge?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category?: string;
}

export interface DayTour {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: 'Cultural & Heritage' | 'Coastal & Fort' | 'Highland & Tea' | 'City & Architecture' | 'Wildlife Safari';
  duration: string;
  pickupAreas: string[];
  priceUsd: number;
  rating: number;
  reviewCount: number;
  coverImage: string;
  gallery: string[];
  overview: string;
  highlights: { title: string; subtitle: string; description: string }[];
  routeSummary: string;
  mileageKm: number;
  driveHours: string;
  itinerary: ItineraryStep[];
  inclusions: string[];
  exclusions: string[];
  addons: TourAddon[];
  preparationTips: { title: string; description: string }[];
  faqs: FAQItem[];
  vehicleRates: { label: string; category: string; priceUsd: number }[];
  published: boolean;
  featured: boolean;
}

export interface AccommodationTier {
  id: string;
  label: string;
  badge?: string;
  description: string;
  sampleProperties: string;
  priceSupplementUsd: number;
}

export interface TourPackage {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  durationDays: number;
  durationNights: number;
  theme: string;
  startingPriceUsd: number;
  rating: number;
  reviewCount: number;
  coverImage: string;
  gallery: string[];
  overview: string;
  routeStops: string[];
  totalDistanceKm: number;
  avgDailyDrive: string;
  days: ItineraryStep[];
  accommodationTiers: AccommodationTier[];
  inclusions: string[];
  exclusions: string[];
  optionalUpgrades: TourAddon[];
  travelerAdvice: { title: string; description: string }[];
  faqs: FAQItem[];
  customizable: boolean;
  published: boolean;
  featured: boolean;
}

export interface TransferVehicleRate {
  vehicleId: string;
  category: string;
  model: string;
  passengers: string;
  luggage: string;
  priceUsd: number;
  features: string[];
  image: string;
}

export interface AirportTransferRoute {
  id: string;
  slug: string;
  title: string;
  origin: string;
  destination: string;
  distanceKm: number;
  travelTime: string;
  highway: string;
  description: string;
  heroImage: string;
  vehicleRates: TransferVehicleRate[];
  inclusions: string[];
  exclusions: string[];
  faqs: FAQItem[];
  popular: boolean;
  active: boolean;
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  region: 'Cultural Triangle' | 'Hill Country' | 'Southern Coast' | 'Wildlife & East' | 'Western Hub';
  tagline: string;
  shortDescription: string;
  overview: string;
  bestTimeToVisit: string;
  elevationOrClimate: string;
  driveFromColombo: string;
  heroImage: string;
  gallery: string[];
  topAttractions: { name: string; description: string; duration: string }[];
  travelTips: string[];
  featuredTourSlugs: string[];
  featuredPackageSlugs: string[];
  transferSlug: string;
}

export type VehicleStatus = 'available' | 'en-route' | 'maintenance' | 'reserved';

export interface Vehicle {
  id: string;
  name: string;
  category: 'Executive Sedan' | 'Luxury SUV' | 'Premium Van' | 'VIP MPV';
  model: string;
  registration: string;
  passengers: number;
  luggage: number;
  transmission: string;
  fuel: string;
  amenities: string[];
  dailyRateUsd: number;
  transferBaseUsd: number;
  image: string;
  gallery: string[];
  status: VehicleStatus;
  assignedDriver?: string;
  insuranceValidUntil: string;
  lastInspection: string;
}

export type BookingStatus =
  | 'new'
  | 'pending-review'
  | 'quote-sent'
  | 'confirmed'
  | 'in-progress'
  | 'completed'
  | 'cancelled';

export interface InternalNote {
  id: string;
  author: string;
  timestamp: string;
  text: string;
}

export interface Booking {
  id: string;
  reference: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  nationality: string;
  vipTier: 'Standard' | 'VIP Gold' | 'VIP Platinum';
  serviceType: 'Multi-Day Package' | 'Day Tour' | 'Airport Transfer' | 'Custom Tour';
  serviceTitle: string;
  routeSummary: string;
  startDate: string;
  endDate: string;
  adults: number;
  children: number;
  luggageCount: number;
  flightNumber?: string;
  vehicleId?: string;
  vehicleName: string;
  driverName?: string;
  driverPhone?: string;
  estimatedValueUsd: number;
  depositPaidUsd: number;
  status: BookingStatus;
  createdAt: string;
  specialRequests: string;
  internalNotes: InternalNote[];
  auditLog: { timestamp: string; message: string }[];
}

export type QuotationStatus = 'draft' | 'sent' | 'accepted' | 'expired';

export interface QuotationLineItem {
  id: string;
  category: string;
  description: string;
  qty: number;
  days: number;
  unitPriceUsd: number;
}

export interface Quotation {
  id: string;
  quoteNumber: string;
  bookingRef?: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  serviceType: string;
  tourTitle: string;
  routeStops: string[];
  travelDates: string;
  adults: number;
  children: number;
  vehicleTier: string;
  currency: CurrencyCode;
  lineItems: QuotationLineItem[];
  discountPercent: number;
  applyTdlTax: boolean;
  applyServiceTax: boolean;
  depositPercent: number;
  status: QuotationStatus;
  validUntil: string;
  createdAt: string;
  internalCosts: {
    chauffeurAllowanceUsd: number;
    fuelTollsUsd: number;
    safariTicketsUsd: number;
    hotelNetUsd: number;
    notes: string;
  };
}

export type CustomRequestStatus = 'new' | 'planning' | 'quoted' | 'converted' | 'archived';

export interface CustomTourRequest {
  id: string;
  reference: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  country: string;
  arrivalDate: string;
  departureDate: string;
  adults: number;
  children: number;
  pickupHub: string;
  destinations: string[];
  interests: string[];
  vehicleTier: string;
  accommodationTier: string;
  travelPace: string;
  budgetEstimate: string;
  specialRequests: string;
  status: CustomRequestStatus;
  createdAt: string;
  internalNotes: string;
  draftItinerary: { day: number; location: string; activity: string }[];
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  vipTier: 'Standard' | 'VIP Gold' | 'VIP Platinum';
  totalBookings: number;
  lifetimeSpendUsd: number;
  lastTripDate: string;
  notes: string;
  joinedAt: string;
}

export interface Review {
  id: string;
  customerName: string;
  country: string;
  tourTitle: string;
  rating: number;
  comment: string;
  date: string;
  status: 'approved' | 'pending' | 'flagged';
  featured: boolean;
  adminReply?: string;
  photo?: string;
}

export interface MediaAsset {
  id: string;
  title: string;
  folder: 'Destinations' | 'Fleet' | 'Day Tours' | 'Packages' | 'Operations';
  url: string;
  dimensions: string;
  sizeLabel: string;
  uploadedAt: string;
  alt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'Super Admin' | 'Operations Lead' | 'Sales & Quotes' | 'Senior Chauffeur' | 'Fleet Coordinator';
  status: 'active' | 'on-duty' | 'off-duty';
  sltdaBadge?: string;
  avatar: string;
  joinedAt: string;
  completedTrips: number;
}

export interface SiteContent {
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  heroImageUrl?: string;
  driverName?: string;
  driverTitle?: string;
  driverPhotoUrl?: string;
  aboutHeadline: string;
  aboutStory: string;
  aboutImageUrl?: string;
  conciergePhone: string;
  whatsappNumber: string;
  conciergeEmail: string;
  colomboAddress: string;
  airportCounter: string;
  footerBio?: string;
  copyrightText?: string;
  googleReviewsUrl?: string;
  tripAdvisorUrl?: string;
  seoTitleSuffix: string;
  seoDescription: string;
}

export interface GlobalSettings {
  companyName: string;
  sltdaRegNumber: string;
  defaultCurrency: CurrencyCode;
  lkrRate: number;
  eurRate: number;
  tdlTaxPercent: number;
  serviceChargePercent: number;
  defaultDepositPercent: number;
  slaAlertMinutes: number;
  emailNotifications: boolean;
  whatsappAlerts: boolean;
  autoConfirmTransfers: boolean;
}
