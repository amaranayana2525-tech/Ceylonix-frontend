'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type {
  AirportTransferRoute,
  Booking,
  BookingStatus,
  CustomRequestStatus,
  CustomTourRequest,
  Customer,
  DayTour,
  FAQItem,
  GlobalSettings,
  MediaAsset,
  Quotation,
  Review,
  SiteContent,
  TeamMember,
  TourPackage,
  Vehicle,
  VehicleStatus,
} from '@/types';
import { INITIAL_DAY_TOURS } from '@/data/dayTours';
import { INITIAL_TOUR_PACKAGES } from '@/data/packages';
import { INITIAL_TRANSFER_ROUTES } from '@/data/transfers';
import { INITIAL_VEHICLES } from '@/data/vehicles';
import {
  INITIAL_BOOKINGS,
  INITIAL_CUSTOM_REQUESTS,
  INITIAL_QUOTATIONS,
} from '@/data/bookings';
import {
  GENERAL_FAQS,
  INITIAL_CUSTOMERS,
  INITIAL_MEDIA,
  INITIAL_REVIEWS,
  INITIAL_TEAM,
} from '@/data/operations';
import { INITIAL_SETTINGS, INITIAL_SITE_CONTENT } from '@/data/siteContent';
import {
  adminApi,
  authApi,
  publicApi,
  type BackendAdminRole,
  type BackendAdminUser,
  type BackendAnalyticsOverview,
  type BackendBooking,
  type BackendBookingStatus,
  type BackendCustomTourRequest,
  type BackendCustomTourStatus,
  type BackendCustomer,
  type BackendFAQ,
  type BackendMediaAsset,
  type BackendMediaCategory,
  type BackendNotification,
  type BackendReview,
  type BackendReviewStatus,
  type BackendServiceType,
  type BackendUserStatus,
} from '@/services/apiClient';

export interface AdminUser {
  id: string;
  name: string;
  fullName: string;
  email: string;
  role: BackendAdminRole;
  status: string;
}

export type ManagedFAQItem = FAQItem & { id?: string };

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function isUuid(value?: string | null): value is string {
  return Boolean(value && UUID_RE.test(value));
}

function mapBackendServiceType(st: BackendServiceType): Booking['serviceType'] {
  switch (st) {
    case 'AIRPORT_TRANSFER':
      return 'Airport Transfer';
    case 'DAY_TOUR':
      return 'Day Tour';
    case 'TOUR_PACKAGE':
      return 'Multi-Day Package';
    case 'CUSTOM_TOUR':
      return 'Custom Tour';
  }
}

function mapFrontendServiceType(st: Booking['serviceType']): BackendServiceType {
  switch (st) {
    case 'Airport Transfer':
      return 'AIRPORT_TRANSFER';
    case 'Day Tour':
      return 'DAY_TOUR';
    case 'Multi-Day Package':
      return 'TOUR_PACKAGE';
    case 'Custom Tour':
      return 'CUSTOM_TOUR';
  }
}

function mapBackendBookingStatus(s: BackendBookingStatus): BookingStatus {
  switch (s) {
    case 'NEW_INQUIRY':
      return 'new';
    case 'REVIEWING':
    case 'AWAITING_CUSTOMER':
      return 'pending-review';
    case 'QUOTATION_SENT':
      return 'quote-sent';
    case 'CONFIRMED':
    case 'PAID':
      return 'confirmed';
    case 'COMPLETED':
      return 'completed';
    case 'CANCELLED':
    case 'REJECTED':
      return 'cancelled';
  }
}

function mapFrontendBookingStatus(s: BookingStatus): BackendBookingStatus {
  switch (s) {
    case 'new':
      return 'NEW_INQUIRY';
    case 'pending-review':
      return 'REVIEWING';
    case 'quote-sent':
      return 'QUOTATION_SENT';
    case 'confirmed':
      return 'CONFIRMED';
    case 'in-progress':
      return 'PAID';
    case 'completed':
      return 'COMPLETED';
    case 'cancelled':
      return 'CANCELLED';
  }
}

function mapBackendCustomStatus(s: BackendCustomTourStatus): CustomRequestStatus {
  switch (s) {
    case 'NEW':
    case 'REVIEWING':
      return 'new';
    case 'PLANNING':
      return 'planning';
    case 'QUOTATION_SENT':
      return 'quoted';
    case 'ACCEPTED':
      return 'converted';
    case 'REJECTED':
      return 'archived';
  }
}

function mapFrontendCustomStatus(s: CustomRequestStatus): BackendCustomTourStatus {
  switch (s) {
    case 'new':
      return 'NEW';
    case 'planning':
      return 'PLANNING';
    case 'quoted':
      return 'QUOTATION_SENT';
    case 'converted':
      return 'ACCEPTED';
    case 'archived':
      return 'REJECTED';
  }
}

function mapBackendReviewStatus(status?: BackendReviewStatus): Review['status'] {
  switch (status) {
    case 'PENDING':
      return 'pending';
    case 'FLAGGED':
    case 'REJECTED':
      return 'flagged';
    case 'APPROVED':
    default:
      return 'approved';
  }
}

function mapFrontendReviewStatus(status: Review['status']): BackendReviewStatus {
  switch (status) {
    case 'approved':
      return 'APPROVED';
    case 'pending':
      return 'PENDING';
    case 'flagged':
      return 'FLAGGED';
  }
}

function mapBackendReviewToUi(r: BackendReview): Review {
  return {
    id: r.id,
    customerName: r.reviewerName,
    country: r.reviewerCountry || 'International Guest',
    tourTitle: r.tour?.title || (r.booking?.bookingReference ? `Trip ${r.booking.bookingReference}` : 'Private Sri Lanka Tour'),
    rating: r.rating,
    comment: r.reviewText,
    date: r.createdAt.slice(0, 10),
    status: mapBackendReviewStatus(r.moderationStatus),
    featured: r.featured,
    adminReply: r.adminReply || undefined,
    photo: r.reviewImageUrls?.[0],
  };
}

function mapMediaCategoryToFolder(category: BackendMediaCategory): MediaAsset['folder'] {
  switch (category) {
    case 'VEHICLES':
      return 'Fleet';
    case 'TOURS':
      return 'Day Tours';
    case 'PACKAGES':
      return 'Packages';
    case 'DESTINATIONS':
      return 'Destinations';
    default:
      return 'Operations';
  }
}

function mapBackendMediaToUi(m: BackendMediaAsset): MediaAsset {
  return {
    id: m.id,
    title: m.originalFilename.replace(/\.[^.]+$/, ''),
    folder: mapMediaCategoryToFolder(m.category),
    url: m.publicUrl,
    dimensions: m.width && m.height ? `${m.width} × ${m.height}` : 'Cloudflare R2',
    sizeLabel: `${Math.max(1, Math.round(m.fileSize / 1024))} KB`,
    uploadedAt: m.createdAt.slice(0, 10),
    alt: m.altText || m.originalFilename,
  };
}

function mapBackendFaqToUi(f: BackendFAQ): ManagedFAQItem {
  return {
    id: f.id,
    category: f.category,
    question: f.question,
    answer: f.answer,
  };
}

function normalizeVipTier(tier?: string | null): Booking['vipTier'] {
  if (tier === 'VIP Gold' || tier === 'VIP Platinum') return tier;
  return 'Standard';
}

function mapBackendBookingToUi(b: BackendBooking): Booking {
  const serviceTypeLabel = mapBackendServiceType(b.serviceType);
  const serviceTitle =
    b.tour?.title ||
    b.tourPackage?.name ||
    b.transferRoute?.title ||
    serviceTypeLabel;

  return {
    id: b.id,
    reference: b.bookingReference.startsWith('#') ? b.bookingReference : `#${b.bookingReference}`,
    customerId: b.customerId,
    customerName: b.customer?.fullName || 'Guest',
    customerEmail: b.customer?.email || '',
    customerPhone: b.customer?.phone || '',
    nationality: b.customer?.country || 'International',
    vipTier: normalizeVipTier(b.customer?.vipTier),
    serviceType: serviceTypeLabel,
    serviceTitle,
    routeSummary: b.dropoffLocation ? `${b.pickupLocation} → ${b.dropoffLocation}` : b.pickupLocation,
    startDate: b.travelDate.slice(0, 10),
    endDate: (b.endDate || b.travelDate).slice(0, 10),
    adults: b.adultCount,
    children: b.childCount,
    luggageCount: b.luggageCount,
    flightNumber: b.flightNumber || undefined,
    vehicleId: b.vehicleAssignment?.[0]?.vehicle?.id,
    vehicleName: b.vehicleAssignment?.[0]?.vehicle?.name || 'Pending Allocation',
    driverName: b.driverAssignment?.[0]?.driver?.fullName,
    driverPhone: b.driverAssignment?.[0]?.driver?.phone,
    estimatedValueUsd: 0,
    depositPaidUsd: 0,
    status: mapBackendBookingStatus(b.status),
    createdAt: b.createdAt.slice(0, 10),
    specialRequests: b.customerNotes || '',
    internalNotes: [],
    auditLog: [],
  };
}

function mapBackendCustomTourToUi(r: BackendCustomTourRequest): CustomTourRequest {
  const destinations = (r.destinations || []).map((d) => d.destinationName);
  const draft = Array.isArray(r.draftItinerary)
    ? r.draftItinerary.map((item, idx) => ({
        day: typeof item.day === 'number' ? item.day : idx + 1,
        location: item.location || destinations[idx] || 'Sri Lanka',
        activity: item.activity || 'Custom itinerary stop',
      }))
    : destinations.map((loc, idx) => ({
        day: idx + 1,
        location: loc,
        activity: `Private chauffeured exploration of ${loc}`,
      }));

  return {
    id: r.id,
    reference: r.reference.startsWith('#') ? r.reference : `#${r.reference}`,
    customerName: r.customer?.fullName || 'Guest',
    customerEmail: r.customer?.email || '',
    customerPhone: r.customer?.phone || '',
    country: r.customer?.country || 'International',
    arrivalDate: r.arrivalDate.slice(0, 10),
    departureDate: r.departureDate.slice(0, 10),
    adults: r.adults,
    children: r.children,
    pickupHub: r.pickupHub || 'Bandaranaike Intl (CMB)',
    destinations,
    interests: (r.interests || []).map((i) => i.interest),
    vehicleTier: r.vehiclePreference || 'Executive Sedan',
    accommodationTier: r.accommodationPreference || 'Custom',
    travelPace: r.travelPace || 'Balanced',
    budgetEstimate: r.budgetRange || 'Custom Quote',
    specialRequests: r.specialRequests || '',
    status: mapBackendCustomStatus(r.status),
    createdAt: r.createdAt.slice(0, 10),
    internalNotes: r.adminNotes || '',
    draftItinerary: draft,
  };
}

function mapBackendCustomerToUi(c: BackendCustomer): Customer {
  return {
    id: c.id,
    name: c.fullName,
    email: c.email,
    phone: c.phone || c.whatsapp || '',
    country: c.country || 'International',
    vipTier: normalizeVipTier(c.vipTier),
    totalBookings: c._count?.bookings ?? 0,
    lifetimeSpendUsd: 0,
    lastTripDate: c.createdAt.slice(0, 10),
    notes: c.notes || '',
    joinedAt: c.createdAt.slice(0, 10),
  };
}

function toAdminUser(u: BackendAdminUser): AdminUser {
  return {
    id: u.id,
    name: u.fullName,
    fullName: u.fullName,
    email: u.email,
    role: u.role,
    status: u.status,
  };
}

interface AdminStoreContextValue {
  adminUser: AdminUser | null;
  authLoading: boolean;
  apiConnected: boolean;
  loginAdmin: (email: string, password: string) => Promise<AdminUser>;
  logoutAdmin: () => Promise<void>;
  refreshAdminData: (role?: BackendAdminRole) => Promise<void>;

  backendUsers: BackendAdminUser[];
  createBackendUser: (payload: {
    fullName: string;
    email: string;
    phone?: string;
    password: string;
    role: BackendAdminRole;
  }) => Promise<BackendAdminUser>;
  updateBackendUserRole: (id: string, role: BackendAdminRole) => Promise<BackendAdminUser>;
  updateBackendUserStatus: (id: string, status: BackendUserStatus) => Promise<BackendAdminUser>;

  analyticsOverview: BackendAnalyticsOverview | null;
  adminNotifications: BackendNotification[];
  unreadNotificationsCount: number;

  bookings: Booking[];
  addBooking: (
    booking: Omit<Booking, 'id' | 'reference' | 'createdAt' | 'internalNotes' | 'auditLog'>
  ) => Promise<Booking>;
  updateBookingStatus: (id: string, status: BookingStatus) => Promise<void>;
  assignVehicleToBooking: (
    bookingId: string,
    vehicleId: string,
    driverName: string,
    driverPhone: string
  ) => void;
  addBookingNote: (bookingId: string, text: string, author?: string) => Promise<void>;

  quotations: Quotation[];
  saveQuotation: (quote: Quotation) => void;
  deleteQuotation: (id: string) => void;

  dayTours: DayTour[];
  saveDayTour: (tour: DayTour) => void;
  toggleDayTourPublished: (id: string) => void;
  deleteDayTour: (id: string) => void;

  tourPackages: TourPackage[];
  saveTourPackage: (pkg: TourPackage) => void;
  togglePackagePublished: (id: string) => void;
  togglePackageCustomizable: (id: string) => void;
  deleteTourPackage: (id: string) => void;

  customRequests: CustomTourRequest[];
  addCustomRequest: (
    req: Omit<
      CustomTourRequest,
      'id' | 'reference' | 'status' | 'createdAt' | 'internalNotes' | 'draftItinerary'
    >
  ) => Promise<CustomTourRequest>;
  updateCustomRequest: (id: string, patch: Partial<CustomTourRequest>) => void;
  updateCustomRequestStatus: (id: string, status: CustomRequestStatus) => Promise<void>;

  transferRoutes: AirportTransferRoute[];
  saveTransferRoute: (route: AirportTransferRoute) => void;
  deleteTransferRoute: (id: string) => void;

  vehicles: Vehicle[];
  saveVehicle: (vehicle: Vehicle) => void;
  updateVehicleStatus: (id: string, status: VehicleStatus) => void;
  deleteVehicle: (id: string) => void;

  customers: Customer[];
  saveCustomer: (customer: Customer) => void;

  reviews: Review[];
  updateReviewStatus: (id: string, status: Review['status']) => Promise<void>;
  toggleReviewFeatured: (id: string) => Promise<void>;
  replyToReview: (id: string, reply: string) => Promise<void>;
  deleteReview: (id: string) => Promise<void>;

  faqs: ManagedFAQItem[];
  createFaq: (input: { category: string; question: string; answer: string }) => Promise<void>;
  deleteFaq: (id: string) => Promise<void>;

  media: MediaAsset[];
  addMediaAsset: (asset: MediaAsset) => void;
  uploadMedia: (file: File, category?: BackendMediaCategory, altText?: string) => Promise<MediaAsset>;
  deleteMediaAsset: (id: string) => Promise<void>;

  team: TeamMember[];
  saveTeamMember: (member: TeamMember) => void;
  toggleTeamStatus: (id: string) => void;

  siteContent: SiteContent;
  updateSiteContent: (content: SiteContent) => Promise<void>;

  settings: GlobalSettings;
  updateSettings: (settings: GlobalSettings) => Promise<void>;
}

const AdminStoreContext = createContext<AdminStoreContextValue | undefined>(undefined);

export function AdminStoreProvider({ children }: { children: React.ReactNode }) {
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  const [apiConnected, setApiConnected] = useState<boolean>(false);

  const [backendUsers, setBackendUsers] = useState<BackendAdminUser[]>([]);
  const [analyticsOverview, setAnalyticsOverview] = useState<BackendAnalyticsOverview | null>(null);
  const [adminNotifications, setAdminNotifications] = useState<BackendNotification[]>([]);
  const [unreadNotificationsCount, setUnreadNotificationsCount] = useState<number>(0);

  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [quotations, setQuotations] = useState<Quotation[]>(INITIAL_QUOTATIONS);
  const [dayTours, setDayTours] = useState<DayTour[]>(INITIAL_DAY_TOURS);
  const [tourPackages, setTourPackages] = useState<TourPackage[]>(INITIAL_TOUR_PACKAGES);
  const [customRequests, setCustomRequests] = useState<CustomTourRequest[]>(INITIAL_CUSTOM_REQUESTS);
  const [transferRoutes, setTransferRoutes] = useState<AirportTransferRoute[]>(INITIAL_TRANSFER_ROUTES);
  const [vehicles, setVehicles] = useState<Vehicle[]>(INITIAL_VEHICLES);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [faqs, setFaqs] = useState<ManagedFAQItem[]>(GENERAL_FAQS);
  const [media, setMedia] = useState<MediaAsset[]>(INITIAL_MEDIA);
  const [team, setTeam] = useState<TeamMember[]>(INITIAL_TEAM);
  const [siteContent, setSiteContent] = useState<SiteContent>(INITIAL_SITE_CONTENT);
  const [settings, setSettings] = useState<GlobalSettings>(INITIAL_SETTINGS);

  const persistSettingBackground = useCallback((key: string, value: unknown) => {
    void adminApi.saveSettings([{ key, value }]).catch(() => {
      // Ignore background sync failures if unauthenticated
    });
  }, []);

  const refreshAdminData = useCallback(async (role?: BackendAdminRole) => {
    const canManageUsers = role === 'SUPER_ADMIN' || role === 'ADMINISTRATOR';

    const [
      bookingsRes,
      customToursRes,
      customersRes,
      analyticsRes,
      notificationsRes,
      reviewsRes,
      mediaRes,
      faqsRes,
      usersRes,
    ] = await Promise.allSettled([
      adminApi.listBookings(),
      adminApi.listCustomTours(),
      adminApi.listCustomers(),
      adminApi.getAnalyticsOverview(),
      adminApi.getNotifications(),
      adminApi.listReviews(),
      adminApi.listMedia(),
      adminApi.listFaqs(),
      canManageUsers ? adminApi.listUsers() : Promise.resolve([] as BackendAdminUser[]),
    ]);

    if (bookingsRes.status === 'fulfilled') {
      setBookings(bookingsRes.value.map(mapBackendBookingToUi));
    }
    if (customToursRes.status === 'fulfilled') {
      setCustomRequests(customToursRes.value.map(mapBackendCustomTourToUi));
    }
    if (customersRes.status === 'fulfilled') {
      setCustomers(customersRes.value.map(mapBackendCustomerToUi));
    }
    if (analyticsRes.status === 'fulfilled') {
      setAnalyticsOverview(analyticsRes.value);
    }
    if (notificationsRes.status === 'fulfilled') {
      setAdminNotifications(notificationsRes.value.notifications);
      setUnreadNotificationsCount(notificationsRes.value.unreadCount);
    }
    if (reviewsRes.status === 'fulfilled' && reviewsRes.value.length > 0) {
      setReviews(reviewsRes.value.map(mapBackendReviewToUi));
    }
    if (mediaRes.status === 'fulfilled' && mediaRes.value.length > 0) {
      setMedia(mediaRes.value.map(mapBackendMediaToUi));
    }
    if (faqsRes.status === 'fulfilled' && faqsRes.value.length > 0) {
      setFaqs(faqsRes.value.map(mapBackendFaqToUi));
    }
    if (usersRes.status === 'fulfilled' && canManageUsers) {
      setBackendUsers(usersRes.value);
    }
  }, []);

  // Hydrate public CMS content, live catalog, approved reviews, and FAQs on mount
  useEffect(() => {
    let active = true;
    (async () => {
      const [contentRes, reviewsRes, faqsRes] = await Promise.allSettled([
        publicApi.getSiteContent(),
        publicApi.getReviews(),
        publicApi.getFaqs(),
      ]);
      if (!active) return;

      if (contentRes.status === 'fulfilled') {
        const s = contentRes.value.settings || {};
        if (s.siteContent && typeof s.siteContent === 'object') {
          setSiteContent((prev) => ({
            ...prev,
            ...(s.siteContent as Partial<SiteContent>),
          }));
        }
        if (s.globalSettings && typeof s.globalSettings === 'object') {
          setSettings((prev) => ({
            ...prev,
            ...(s.globalSettings as Partial<GlobalSettings>),
          }));
        }
        if (Array.isArray(s.catalog_day_tours) && s.catalog_day_tours.length > 0) {
          setDayTours(s.catalog_day_tours as DayTour[]);
        }
        if (Array.isArray(s.catalog_tour_packages) && s.catalog_tour_packages.length > 0) {
          setTourPackages(s.catalog_tour_packages as TourPackage[]);
        }
        if (Array.isArray(s.catalog_transfers) && s.catalog_transfers.length > 0) {
          setTransferRoutes(s.catalog_transfers as AirportTransferRoute[]);
        }
        if (Array.isArray(s.catalog_vehicles) && s.catalog_vehicles.length > 0) {
          setVehicles(s.catalog_vehicles as Vehicle[]);
        }
      }

      if (reviewsRes.status === 'fulfilled' && reviewsRes.value.length > 0) {
        setReviews(reviewsRes.value.map(mapBackendReviewToUi));
      }

      if (faqsRes.status === 'fulfilled' && faqsRes.value.length > 0) {
        setFaqs(faqsRes.value.map(mapBackendFaqToUi));
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  // Restore authenticated owner session on mount
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const profile = await authApi.me();
        if (!active) return;
        const mapped = toAdminUser(profile);
        setAdminUser(mapped);
        setApiConnected(true);
        await refreshAdminData(mapped.role);
      } catch {
        if (!active) return;
        setAdminUser(null);
      } finally {
        if (active) {
          setAuthLoading(false);
        }
      }
    })();

    return () => {
      active = false;
    };
  }, [refreshAdminData]);

  const loginAdmin = useCallback(
    async (email: string, password: string): Promise<AdminUser> => {
      const auth = await authApi.login(email, password);
      const mapped = toAdminUser(auth.user);
      setAdminUser(mapped);
      setApiConnected(true);
      void refreshAdminData(mapped.role);
      return mapped;
    },
    [refreshAdminData]
  );

  const logoutAdmin = useCallback(async () => {
    try {
      await authApi.logout();
    } catch {
      // Clear local session state even if network logout fails
    }
    setAdminUser(null);
    setBackendUsers([]);
    setAnalyticsOverview(null);
    setAdminNotifications([]);
    setUnreadNotificationsCount(0);
  }, []);

  const createBackendUser = useCallback(
    async (payload: {
      fullName: string;
      email: string;
      phone?: string;
      password: string;
      role: BackendAdminRole;
    }) => {
      const created = await adminApi.createUser(payload);
      const list = await adminApi.listUsers();
      setBackendUsers(list);
      return created;
    },
    []
  );

  const updateBackendUserRole = useCallback(async (id: string, role: BackendAdminRole) => {
    const updated = await adminApi.updateUserRole(id, role);
    setBackendUsers((prev) => prev.map((u) => (u.id === id ? updated : u)));
    return updated;
  }, []);

  const updateBackendUserStatus = useCallback(async (id: string, status: BackendUserStatus) => {
    const updated = await adminApi.updateUserStatus(id, status);
    setBackendUsers((prev) => prev.map((u) => (u.id === id ? updated : u)));
    return updated;
  }, []);

  const addBooking = useCallback(
    async (
      input: Omit<Booking, 'id' | 'reference' | 'createdAt' | 'internalNotes' | 'auditLog'>
    ): Promise<Booking> => {
      const routeParts = input.routeSummary.split('→').map((s) => s.trim());
      const pickupLocation =
        routeParts[0] && routeParts[0].length >= 2 ? routeParts[0] : 'Colombo / BIA';
      const dropoffLocation = routeParts[1] || input.serviceTitle;

      const createdRes = await publicApi.submitBooking({
        serviceType: mapFrontendServiceType(input.serviceType),
        preferredVehicleId: isUuid(input.vehicleId) ? input.vehicleId : undefined,
        travelDate: input.startDate.slice(0, 10),
        endDate: input.endDate ? input.endDate.slice(0, 10) : undefined,
        pickupLocation,
        dropoffLocation,
        adultCount: Math.max(1, input.adults),
        childCount: Math.max(0, input.children),
        luggageCount: Math.max(0, input.luggageCount),
        flightNumber: input.flightNumber || undefined,
        currency: 'USD',
        customerNotes: input.specialRequests || undefined,
        customer: {
          fullName: input.customerName.trim(),
          email: input.customerEmail.trim(),
          phone: input.customerPhone.trim(),
          country: input.nationality?.trim() || 'International',
        },
      });

      const nowLabel = createdRes.createdAt
        ? createdRes.createdAt.slice(0, 10)
        : new Date().toISOString().slice(0, 10);

      const created: Booking = {
        ...input,
        id: createdRes.id,
        reference: createdRes.bookingReference.startsWith('#')
          ? createdRes.bookingReference
          : `#${createdRes.bookingReference}`,
        createdAt: nowLabel,
        internalNotes: [],
        auditLog: [{ timestamp: nowLabel, message: 'Submitted to Ceylonix Drive backend API.' }],
      };

      setBookings((prev) => [created, ...prev]);
      return created;
    },
    []
  );

  const updateBookingStatus = useCallback(async (id: string, status: BookingStatus) => {
    if (isUuid(id)) {
      await adminApi.updateBookingStatus(id, mapFrontendBookingStatus(status));
    }

    setBookings((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              status,
              auditLog: [
                { timestamp: 'Just now (SLT)', message: `Status updated to "${status}".` },
                ...b.auditLog,
              ],
            }
          : b
      )
    );
  }, []);

  const assignVehicleToBooking = useCallback(
    (bookingId: string, vehicleId: string, driverName: string, driverPhone: string) => {
      const vehicle = vehicles.find((v) => v.id === vehicleId);
      setBookings((prev) =>
        prev.map((b) =>
          b.id === bookingId
            ? {
                ...b,
                vehicleId,
                vehicleName: vehicle ? vehicle.name : b.vehicleName,
                driverName,
                driverPhone,
                auditLog: [
                  {
                    timestamp: 'Just now (SLT)',
                    message: `Assigned ${vehicle ? vehicle.name : 'vehicle'} & chauffeur ${driverName}.`,
                  },
                  ...b.auditLog,
                ],
              }
            : b
        )
      );
    },
    [vehicles]
  );

  const addBookingNote = useCallback(
    async (bookingId: string, text: string, author = 'Owner') => {
      if (isUuid(bookingId)) {
        await adminApi.addBookingNote(bookingId, text);
      }

      setBookings((prev) =>
        prev.map((b) =>
          b.id === bookingId
            ? {
                ...b,
                internalNotes: [
                  {
                    id: `note-${Date.now()}`,
                    author: adminUser?.name || author,
                    timestamp: 'Just now (SLT)',
                    text,
                  },
                  ...b.internalNotes,
                ],
              }
            : b
        )
      );
    },
    [adminUser?.name]
  );

  const saveQuotation = useCallback((quote: Quotation) => {
    setQuotations((prev) => {
      const exists = prev.some((q) => q.id === quote.id);
      return exists ? prev.map((q) => (q.id === quote.id ? quote : q)) : [quote, ...prev];
    });
  }, []);

  const deleteQuotation = useCallback((id: string) => {
    setQuotations((prev) => prev.filter((q) => q.id !== id));
  }, []);

  const saveDayTour = useCallback(
    (tour: DayTour) => {
      setDayTours((prev) => {
        const exists = prev.some((t) => t.id === tour.id);
        const next = exists ? prev.map((t) => (t.id === tour.id ? tour : t)) : [tour, ...prev];
        persistSettingBackground('catalog_day_tours', next);
        return next;
      });
    },
    [persistSettingBackground]
  );

  const toggleDayTourPublished = useCallback(
    (id: string) => {
      setDayTours((prev) => {
        const next = prev.map((t) => (t.id === id ? { ...t, published: !t.published } : t));
        persistSettingBackground('catalog_day_tours', next);
        return next;
      });
    },
    [persistSettingBackground]
  );

  const deleteDayTour = useCallback(
    (id: string) => {
      setDayTours((prev) => {
        const next = prev.filter((t) => t.id !== id);
        persistSettingBackground('catalog_day_tours', next);
        return next;
      });
    },
    [persistSettingBackground]
  );

  const saveTourPackage = useCallback(
    (pkg: TourPackage) => {
      setTourPackages((prev) => {
        const exists = prev.some((p) => p.id === pkg.id);
        const next = exists ? prev.map((p) => (p.id === pkg.id ? pkg : p)) : [pkg, ...prev];
        persistSettingBackground('catalog_tour_packages', next);
        return next;
      });
    },
    [persistSettingBackground]
  );

  const togglePackagePublished = useCallback(
    (id: string) => {
      setTourPackages((prev) => {
        const next = prev.map((p) => (p.id === id ? { ...p, published: !p.published } : p));
        persistSettingBackground('catalog_tour_packages', next);
        return next;
      });
    },
    [persistSettingBackground]
  );

  const togglePackageCustomizable = useCallback(
    (id: string) => {
      setTourPackages((prev) => {
        const next = prev.map((p) =>
          p.id === id ? { ...p, customizable: !p.customizable } : p
        );
        persistSettingBackground('catalog_tour_packages', next);
        return next;
      });
    },
    [persistSettingBackground]
  );

  const deleteTourPackage = useCallback(
    (id: string) => {
      setTourPackages((prev) => {
        const next = prev.filter((p) => p.id !== id);
        persistSettingBackground('catalog_tour_packages', next);
        return next;
      });
    },
    [persistSettingBackground]
  );

  const addCustomRequest = useCallback(
    async (
      input: Omit<
        CustomTourRequest,
        'id' | 'reference' | 'status' | 'createdAt' | 'internalNotes' | 'draftItinerary'
      >
    ): Promise<CustomTourRequest> => {
      const createdRes = await publicApi.submitCustomTour({
        arrivalDate: input.arrivalDate.slice(0, 10),
        departureDate: input.departureDate.slice(0, 10),
        adults: Math.max(1, input.adults),
        children: Math.max(0, input.children),
        pickupHub: input.pickupHub || undefined,
        destinations: input.destinations,
        interests: input.interests,
        vehiclePreference: input.vehicleTier || undefined,
        accommodationPreference: input.accommodationTier || undefined,
        budgetRange: input.budgetEstimate || undefined,
        travelPace: input.travelPace || undefined,
        specialRequests: input.specialRequests || undefined,
        customer: {
          fullName: input.customerName.trim(),
          email: input.customerEmail.trim(),
          phone: input.customerPhone.trim(),
          country: input.country?.trim() || 'International',
        },
      });

      const created: CustomTourRequest = {
        ...input,
        id: createdRes.id,
        reference: createdRes.reference.startsWith('#')
          ? createdRes.reference
          : `#${createdRes.reference}`,
        status: 'new',
        createdAt: createdRes.createdAt.slice(0, 10),
        internalNotes: '',
        draftItinerary: input.destinations.map((loc, idx) => ({
          day: idx + 1,
          location: loc,
          activity: `Private chauffeured exploration of ${loc}`,
        })),
      };

      setCustomRequests((prev) => [created, ...prev]);
      return created;
    },
    []
  );

  const updateCustomRequest = useCallback((id: string, patch: Partial<CustomTourRequest>) => {
    setCustomRequests((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }, []);

  const updateCustomRequestStatus = useCallback(
    async (id: string, status: CustomRequestStatus) => {
      if (isUuid(id)) {
        await adminApi.updateCustomTourStatus(id, mapFrontendCustomStatus(status));
      }
      setCustomRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    },
    []
  );

  const saveTransferRoute = useCallback(
    (route: AirportTransferRoute) => {
      setTransferRoutes((prev) => {
        const exists = prev.some((r) => r.id === route.id);
        const next = exists ? prev.map((r) => (r.id === route.id ? route : r)) : [route, ...prev];
        persistSettingBackground('catalog_transfers', next);
        return next;
      });
    },
    [persistSettingBackground]
  );

  const deleteTransferRoute = useCallback(
    (id: string) => {
      setTransferRoutes((prev) => {
        const next = prev.filter((r) => r.id !== id);
        persistSettingBackground('catalog_transfers', next);
        return next;
      });
    },
    [persistSettingBackground]
  );

  const saveVehicle = useCallback(
    (vehicle: Vehicle) => {
      setVehicles((prev) => {
        const exists = prev.some((v) => v.id === vehicle.id);
        const next = exists ? prev.map((v) => (v.id === vehicle.id ? vehicle : v)) : [vehicle, ...prev];
        persistSettingBackground('catalog_vehicles', next);
        return next;
      });
    },
    [persistSettingBackground]
  );

  const updateVehicleStatus = useCallback(
    (id: string, status: VehicleStatus) => {
      setVehicles((prev) => {
        const next = prev.map((v) => (v.id === id ? { ...v, status } : v));
        persistSettingBackground('catalog_vehicles', next);
        return next;
      });
    },
    [persistSettingBackground]
  );

  const deleteVehicle = useCallback(
    (id: string) => {
      setVehicles((prev) => {
        const next = prev.filter((v) => v.id !== id);
        persistSettingBackground('catalog_vehicles', next);
        return next;
      });
    },
    [persistSettingBackground]
  );

  const saveCustomer = useCallback((customer: Customer) => {
    setCustomers((prev) => {
      const exists = prev.some((c) => c.id === customer.id);
      return exists ? prev.map((c) => (c.id === customer.id ? customer : c)) : [customer, ...prev];
    });
  }, []);

  const updateReviewStatus = useCallback(async (id: string, status: Review['status']) => {
    if (isUuid(id)) {
      await adminApi.moderateReview(id, { moderationStatus: mapFrontendReviewStatus(status) });
    }
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  }, []);

  const toggleReviewFeatured = useCallback(
    async (id: string) => {
      const target = reviews.find((r) => r.id === id);
      const nextFeatured = target ? !target.featured : true;
      if (isUuid(id)) {
        await adminApi.moderateReview(id, { featured: nextFeatured });
      }
      setReviews((prev) =>
        prev.map((r) => (r.id === id ? { ...r, featured: nextFeatured } : r))
      );
    },
    [reviews]
  );

  const replyToReview = useCallback(async (id: string, reply: string) => {
    if (isUuid(id)) {
      await adminApi.moderateReview(id, { adminReply: reply });
    }
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, adminReply: reply } : r)));
  }, []);

  const deleteReview = useCallback(async (id: string) => {
    if (isUuid(id)) {
      await adminApi.deleteReview(id);
    }
    setReviews((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const createFaq = useCallback(
    async (input: { category: string; question: string; answer: string }) => {
      const created = await adminApi.createFaq({
        ...input,
        published: true,
        sortOrder: faqs.length + 1,
      });
      setFaqs((prev) => [...prev, mapBackendFaqToUi(created)]);
    },
    [faqs.length]
  );

  const deleteFaq = useCallback(async (id: string) => {
    if (isUuid(id)) {
      await adminApi.deleteFaq(id);
    }
    setFaqs((prev) => prev.filter((f) => f.id !== id));
  }, []);

  const addMediaAsset = useCallback((asset: MediaAsset) => {
    setMedia((prev) => [asset, ...prev]);
  }, []);

  const uploadMedia = useCallback(
    async (file: File, category: BackendMediaCategory = 'HOMEPAGE', altText?: string) => {
      const saved = await adminApi.uploadMediaFile(file, category, altText);
      const uiAsset = mapBackendMediaToUi(saved);
      setMedia((prev) => [uiAsset, ...prev]);
      return uiAsset;
    },
    []
  );

  const deleteMediaAsset = useCallback(async (id: string) => {
    if (isUuid(id)) {
      await adminApi.deleteMedia(id);
    }
    setMedia((prev) => prev.filter((m) => m.id !== id));
  }, []);

  const saveTeamMember = useCallback((member: TeamMember) => {
    setTeam((prev) => {
      const exists = prev.some((m) => m.id === member.id);
      return exists ? prev.map((m) => (m.id === member.id ? member : m)) : [member, ...prev];
    });
  }, []);

  const toggleTeamStatus = useCallback((id: string) => {
    setTeam((prev) =>
      prev.map((m) =>
        m.id === id
          ? { ...m, status: m.status === 'off-duty' ? 'on-duty' : 'off-duty' }
          : m
      )
    );
  }, []);

  const updateSiteContent = useCallback(async (content: SiteContent) => {
    await adminApi.saveSettings([{ key: 'siteContent', value: content }]);
    setSiteContent(content);
  }, []);

  const updateSettings = useCallback(async (next: GlobalSettings) => {
    await adminApi.saveSettings([{ key: 'globalSettings', value: next }]);
    setSettings(next);
  }, []);

  return (
    <AdminStoreContext.Provider
      value={{
        adminUser,
        authLoading,
        apiConnected,
        loginAdmin,
        logoutAdmin,
        refreshAdminData,
        backendUsers,
        createBackendUser,
        updateBackendUserRole,
        updateBackendUserStatus,
        analyticsOverview,
        adminNotifications,
        unreadNotificationsCount,
        bookings,
        addBooking,
        updateBookingStatus,
        assignVehicleToBooking,
        addBookingNote,
        quotations,
        saveQuotation,
        deleteQuotation,
        dayTours,
        saveDayTour,
        toggleDayTourPublished,
        deleteDayTour,
        tourPackages,
        saveTourPackage,
        togglePackagePublished,
        togglePackageCustomizable,
        deleteTourPackage,
        customRequests,
        addCustomRequest,
        updateCustomRequest,
        updateCustomRequestStatus,
        transferRoutes,
        saveTransferRoute,
        deleteTransferRoute,
        vehicles,
        saveVehicle,
        updateVehicleStatus,
        deleteVehicle,
        customers,
        saveCustomer,
        reviews,
        updateReviewStatus,
        toggleReviewFeatured,
        replyToReview,
        deleteReview,
        faqs,
        createFaq,
        deleteFaq,
        media,
        addMediaAsset,
        uploadMedia,
        deleteMediaAsset,
        team,
        saveTeamMember,
        toggleTeamStatus,
        siteContent,
        updateSiteContent,
        settings,
        updateSettings,
      }}
    >
      {children}
    </AdminStoreContext.Provider>
  );
}

export function useAdminStore() {
  const ctx = useContext(AdminStoreContext);
  if (!ctx) {
    throw new Error('useAdminStore must be used within AdminStoreProvider');
  }
  return ctx;
}
