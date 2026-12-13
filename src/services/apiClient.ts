/**
 * Typed API client for Ceylonix Drive backend (`ceylonix-api`).
 * Supports cookie-based + Bearer JWT authentication with single-flight token refresh.
 */
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.trim() || 'http://localhost:4000/api/v1';

export function isBackendConfigured(): boolean {
  return Boolean(API_BASE_URL && API_BASE_URL.trim().length > 0);
}

export type BackendAdminRole =
  | 'SUPER_ADMIN'
  | 'ADMINISTRATOR'
  | 'BOOKING_MANAGER'
  | 'CONTENT_MANAGER';

export type BackendUserStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';

export type BackendServiceType =
  | 'AIRPORT_TRANSFER'
  | 'DAY_TOUR'
  | 'TOUR_PACKAGE'
  | 'CUSTOM_TOUR';

export type BackendBookingStatus =
  | 'NEW_INQUIRY'
  | 'REVIEWING'
  | 'QUOTATION_SENT'
  | 'AWAITING_CUSTOMER'
  | 'CONFIRMED'
  | 'PAID'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'REJECTED';

export type BackendCustomTourStatus =
  | 'NEW'
  | 'REVIEWING'
  | 'PLANNING'
  | 'QUOTATION_SENT'
  | 'ACCEPTED'
  | 'REJECTED';

export interface BackendAdminUser {
  id: string;
  fullName: string;
  email: string;
  phone?: string | null;
  role: BackendAdminRole;
  status: BackendUserStatus;
  lastLoginAt?: string | null;
  createdAt?: string;
}

export interface BackendAuthPayload {
  accessToken: string;
  refreshToken: string;
  user: BackendAdminUser;
}

export interface BackendAnalyticsOverview {
  kpis: {
    totalBookings: number;
    newInquiries: number;
    confirmedBookings: number;
    monthlyBookings: number;
    totalCustomers: number;
    totalCustomTours: number;
    pendingReviews: number;
    acceptedQuotationsCount: number;
    acceptedQuotationsTotalMinor: number;
  };
  quotationsByStatus: Array<{
    status: string;
    count: number;
    totalMinor: number;
  }>;
}

export interface BackendNotification {
  id: string;
  type: string;
  title: string;
  message: string;
  entityRef?: string | null;
  isRead: boolean;
  createdAt: string;
}

export interface BackendBooking {
  id: string;
  bookingReference: string;
  customerId: string;
  serviceType: BackendServiceType;
  travelDate: string;
  endDate?: string | null;
  pickupTime?: string | null;
  pickupLocation: string;
  dropoffLocation?: string | null;
  adultCount: number;
  childCount: number;
  passengerCount: number;
  luggageCount: number;
  flightNumber?: string | null;
  customerNotes?: string | null;
  status: BackendBookingStatus;
  currency: 'USD' | 'LKR';
  pricingSnapshot?: Record<string, unknown> | null;
  createdAt: string;
  customer?: {
    id: string;
    fullName: string;
    email: string;
    phone?: string | null;
    country?: string | null;
    vipTier?: string;
  };
  tour?: { id: string; title: string; slug: string } | null;
  tourPackage?: { id: string; name: string; slug: string } | null;
  transferRoute?: { id: string; title: string; slug: string } | null;
  vehicleAssignment?: Array<{
    vehicle?: { id: string; name: string } | null;
  }>;
  driverAssignment?: Array<{
    driver?: { id: string; fullName: string; phone: string } | null;
  }>;
}

export interface BackendCustomTourRequest {
  id: string;
  reference: string;
  customerId: string;
  arrivalDate: string;
  departureDate: string;
  numberOfDays: number;
  adults: number;
  children: number;
  pickupHub?: string | null;
  vehiclePreference?: string | null;
  accommodationPreference?: string | null;
  budgetRange?: string | null;
  travelPace?: string | null;
  specialRequests?: string | null;
  adminNotes?: string | null;
  draftItinerary?: Array<{ day?: number; location?: string; activity?: string }> | null;
  status: BackendCustomTourStatus;
  createdAt: string;
  customer?: {
    id: string;
    fullName: string;
    email: string;
    phone?: string | null;
    country?: string | null;
  };
  destinations?: Array<{ id: string; destinationName: string; sortOrder: number }>;
  interests?: Array<{ id: string; interest: string }>;
}

export interface BackendCustomer {
  id: string;
  fullName: string;
  email: string;
  country?: string | null;
  phone?: string | null;
  whatsapp?: string | null;
  vipTier: string;
  notes?: string | null;
  createdAt: string;
  _count?: {
    bookings?: number;
    customTourRequests?: number;
  };
}

export interface PublicBookingInput {
  idempotencyKey?: string;
  serviceType: BackendServiceType;
  tourId?: string | null;
  packageId?: string | null;
  transferRouteId?: string | null;
  preferredVehicleId?: string | null;
  travelDate: string;
  endDate?: string | null;
  pickupTime?: string | null;
  pickupLocation: string;
  dropoffLocation?: string | null;
  adultCount: number;
  childCount: number;
  luggageCount: number;
  flightNumber?: string | null;
  currency?: 'USD' | 'LKR';
  customerNotes?: string | null;
  customer: {
    fullName: string;
    email: string;
    phone: string;
    whatsapp?: string | null;
    country?: string | null;
  };
}

export interface PublicBookingResponse {
  id: string;
  bookingReference: string;
  serviceType: BackendServiceType;
  status: BackendBookingStatus;
  travelDate: string;
  currency: 'USD' | 'LKR';
  createdAt: string;
}

export interface PublicCustomTourInput {
  arrivalDate: string;
  departureDate: string;
  numberOfDays?: number;
  adults: number;
  children: number;
  pickupHub?: string | null;
  destinations: string[];
  interests: string[];
  vehiclePreference?: string | null;
  accommodationPreference?: string | null;
  budgetRange?: string | null;
  travelPace?: string | null;
  specialRequests?: string | null;
  customer: {
    fullName: string;
    email: string;
    phone: string;
    whatsapp?: string | null;
    country?: string | null;
  };
}

export interface PublicCustomTourResponse {
  id: string;
  reference: string;
  arrivalDate: string;
  departureDate: string;
  numberOfDays: number;
  status: BackendCustomTourStatus;
  createdAt: string;
  destinations: Array<{ id: string; destinationName: string; sortOrder: number }>;
  interests: Array<{ id: string; interest: string }>;
}

export interface PublicContactInput {
  fullName: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export type BackendReviewStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'FLAGGED';

export interface BackendReview {
  id: string;
  reviewerName: string;
  reviewerCountry?: string | null;
  rating: number;
  reviewText: string;
  reviewImageUrls?: string[];
  moderationStatus?: BackendReviewStatus;
  featured: boolean;
  adminReply?: string | null;
  tourId?: string | null;
  tour?: { id?: string; title: string; slug: string } | null;
  booking?: { id: string; bookingReference: string } | null;
  createdAt: string;
}

export interface BackendFAQ {
  id: string;
  category: string;
  question: string;
  answer: string;
  published: boolean;
  sortOrder: number;
  createdAt?: string;
}

export type BackendMediaCategory =
  | 'LOGOS'
  | 'HOMEPAGE'
  | 'DESTINATIONS'
  | 'TOURS'
  | 'PACKAGES'
  | 'TRANSFERS'
  | 'VEHICLES'
  | 'REVIEWS';

export interface BackendMediaAsset {
  id: string;
  category: BackendMediaCategory;
  originalFilename: string;
  publicUrl: string;
  altText?: string | null;
  width?: number | null;
  height?: number | null;
  fileSize: number;
  createdAt: string;
}

export interface PublicSiteContentResponse {
  settings: Record<string, unknown>;
  pages: Record<string, unknown>;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

interface Envelope<T> {
  success: boolean;
  message?: string;
  data: T;
  meta?: PaginationMeta & Record<string, unknown>;
  error?: {
    code?: string;
    details?: unknown[];
  };
}

export class ApiError extends Error {
  status: number;
  code: string;
  details?: unknown[];

  constructor(status: number, message: string, code = 'API_ERROR', details?: unknown[]) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export function formatAdminRoleLabel(_role?: BackendAdminRole): string {
  return 'Owner & Admin';
}

let accessTokenMemory: string | null = null;
let refreshInFlight: Promise<string | null> | null = null;

export function setAccessToken(token: string | null) {
  accessTokenMemory = token;
}

export function getAccessToken(): string | null {
  return accessTokenMemory;
}

function buildUrl(endpoint: string): string {
  const base = API_BASE_URL.replace(/\/$/, '');
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return `${base}${path}`;
}

async function parseJsonSafe(response: Response): Promise<Envelope<unknown> | null> {
  try {
    return (await response.json()) as Envelope<unknown>;
  } catch {
    return null;
  }
}

async function refreshAccessTokenSingleFlight(): Promise<string | null> {
  if (!refreshInFlight) {
    refreshInFlight = (async () => {
      try {
        const res = await fetch(buildUrl('/auth/refresh'), {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({}),
        });
        const payload = (await parseJsonSafe(res)) as Envelope<BackendAuthPayload> | null;
        if (!res.ok || !payload?.success || !payload.data?.accessToken) {
          accessTokenMemory = null;
          return null;
        }
        accessTokenMemory = payload.data.accessToken;
        return accessTokenMemory;
      } catch {
        accessTokenMemory = null;
        return null;
      } finally {
        refreshInFlight = null;
      }
    })();
  }
  return refreshInFlight;
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
  retryOn401 = true
): Promise<{ data: T; meta?: PaginationMeta & Record<string, unknown>; message?: string }> {
  const isAuthBypassEndpoint =
    endpoint.startsWith('/auth/login') ||
    endpoint.startsWith('/auth/refresh') ||
    endpoint.startsWith('/auth/logout');

  const headers = new Headers(options.headers || {});
  if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }
  if (accessTokenMemory && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${accessTokenMemory}`);
  }

  let response: Response;
  try {
    response = await fetch(buildUrl(endpoint), {
      ...options,
      credentials: 'include',
      headers,
    });
  } catch {
    throw new ApiError(
      0,
      'Cannot connect to Ceylonix API server. Please ensure ceylonix-api is running on port 4000.',
      'NETWORK_ERROR'
    );
  }

  if (response.status === 401 && retryOn401 && !isAuthBypassEndpoint) {
    const newToken = await refreshAccessTokenSingleFlight();
    if (newToken) {
      return apiRequest<T>(endpoint, options, false);
    }
    accessTokenMemory = null;
  }

  const envelope = (await parseJsonSafe(response)) as Envelope<T> | null;

  if (!response.ok || !envelope || envelope.success === false) {
    const message =
      envelope?.message || `Request failed with status ${response.status}`;
    const code = envelope?.error?.code || 'API_ERROR';
    throw new ApiError(response.status, message, code, envelope?.error?.details);
  }

  return {
    data: envelope.data,
    meta: envelope.meta,
    message: envelope.message,
  };
}

export const authApi = {
  async login(email: string, password: string): Promise<BackendAuthPayload> {
    const res = await apiRequest<BackendAuthPayload>(
      '/auth/login',
      {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      },
      false
    );
    accessTokenMemory = res.data.accessToken;
    return res.data;
  },

  async me(): Promise<BackendAdminUser> {
    const res = await apiRequest<BackendAdminUser>('/auth/me', { method: 'GET' });
    return res.data;
  },

  async refresh(): Promise<BackendAuthPayload> {
    const res = await apiRequest<BackendAuthPayload>(
      '/auth/refresh',
      {
        method: 'POST',
        body: JSON.stringify({}),
      },
      false
    );
    accessTokenMemory = res.data.accessToken;
    return res.data;
  },

  async logout(): Promise<void> {
    try {
      await apiRequest('/auth/logout', { method: 'POST', body: JSON.stringify({}) }, false);
    } finally {
      accessTokenMemory = null;
    }
  },
};

export const adminApi = {
  async listUsers(params = '?page=1&limit=100') {
    const res = await apiRequest<BackendAdminUser[]>(`/admin/users${params}`);
    return res.data;
  },

  async createUser(payload: {
    fullName: string;
    email: string;
    phone?: string;
    password: string;
    role: BackendAdminRole;
  }) {
    const res = await apiRequest<BackendAdminUser>('/admin/users', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async updateUserRole(id: string, role: BackendAdminRole) {
    const res = await apiRequest<BackendAdminUser>(`/admin/users/${id}/role`, {
      method: 'PATCH',
      body: JSON.stringify({ role }),
    });
    return res.data;
  },

  async updateUserStatus(id: string, status: BackendUserStatus) {
    const res = await apiRequest<BackendAdminUser>(`/admin/users/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    return res.data;
  },

  async listBookings(params = '?page=1&limit=100') {
    const res = await apiRequest<BackendBooking[]>(`/admin/bookings${params}`);
    return res.data;
  },

  async updateBookingStatus(id: string, status: BackendBookingStatus, reason?: string) {
    const res = await apiRequest<BackendBooking>(`/admin/bookings/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status, reason }),
    });
    return res.data;
  },

  async addBookingNote(id: string, note: string) {
    const res = await apiRequest<unknown>(`/admin/bookings/${id}/notes`, {
      method: 'POST',
      body: JSON.stringify({ note }),
    });
    return res.data;
  },

  async listCustomTours(params = '?page=1&limit=100') {
    const res = await apiRequest<BackendCustomTourRequest[]>(`/admin/custom-tours${params}`);
    return res.data;
  },

  async updateCustomTourStatus(id: string, status: BackendCustomTourStatus) {
    const res = await apiRequest<BackendCustomTourRequest>(`/admin/custom-tours/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    return res.data;
  },

  async listCustomers(params = '?page=1&limit=100') {
    const res = await apiRequest<BackendCustomer[]>(`/admin/customers${params}`);
    return res.data;
  },

  async getAnalyticsOverview() {
    const res = await apiRequest<BackendAnalyticsOverview>('/admin/analytics/overview');
    return res.data;
  },

  async getNotifications() {
    const res = await apiRequest<{
      notifications: BackendNotification[];
      unreadCount: number;
    }>('/admin/settings/notifications');
    return res.data;
  },

  async saveSettings(settings: Array<{ key: string; value: unknown }>) {
    const res = await apiRequest<unknown>('/admin/settings', {
      method: 'PATCH',
      body: JSON.stringify({ settings }),
    });
    return res.data;
  },

  async listReviews(params = '?page=1&limit=100') {
    const res = await apiRequest<BackendReview[]>(`/admin/reviews${params}`);
    return res.data;
  },

  async moderateReview(
    id: string,
    body: {
      moderationStatus?: BackendReviewStatus;
      featured?: boolean;
      adminReply?: string | null;
    }
  ) {
    const res = await apiRequest<BackendReview>(`/admin/reviews/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(body),
    });
    return res.data;
  },

  async deleteReview(id: string) {
    const res = await apiRequest<{ deleted: boolean; id: string }>(`/admin/reviews/${id}`, {
      method: 'DELETE',
    });
    return res.data;
  },

  async listFaqs() {
    const res = await apiRequest<BackendFAQ[]>('/admin/cms/faqs');
    return res.data;
  },

  async createFaq(body: {
    category: string;
    question: string;
    answer: string;
    published?: boolean;
    sortOrder?: number;
  }) {
    const res = await apiRequest<BackendFAQ>('/admin/cms/faqs', {
      method: 'POST',
      body: JSON.stringify(body),
    });
    return res.data;
  },

  async deleteFaq(id: string) {
    const res = await apiRequest<{ deleted: boolean; id: string }>(`/admin/cms/faqs/${id}`, {
      method: 'DELETE',
    });
    return res.data;
  },

  async listMedia(params = '?page=1&limit=100') {
    const res = await apiRequest<BackendMediaAsset[]>(`/admin/media${params}`);
    return res.data;
  },

  async uploadMediaFile(
    file: File,
    category: BackendMediaCategory = 'HOMEPAGE',
    altText?: string
  ): Promise<BackendMediaAsset> {
    const allowedMimeTypes = new Set([
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/avif',
    ]);

    let contentType = file.type.trim().toLowerCase();
    if (contentType === 'image/jpg') {
      contentType = 'image/jpeg';
    }
    if (!contentType) {
      const ext = file.name.split('.').pop()?.toLowerCase() || '';
      const extToMime: Record<string, string> = {
        jpg: 'image/jpeg',
        jpeg: 'image/jpeg',
        png: 'image/png',
        webp: 'image/webp',
        avif: 'image/avif',
      };
      contentType = extToMime[ext] || '';
    }

    if (!allowedMimeTypes.has(contentType)) {
      throw new ApiError(
        422,
        'Unsupported image format. Please choose a JPEG, PNG, WebP, or AVIF image.',
        'VALIDATION_ERROR'
      );
    }

    const maxBytes = 10 * 1024 * 1024;
    if (file.size <= 0 || file.size > maxBytes) {
      throw new ApiError(
        413,
        'Image file must be between 1 byte and 10 MB.',
        'PAYLOAD_TOO_LARGE'
      );
    }

    const params = new URLSearchParams({
      filename: file.name,
      category,
      altText: altText || file.name,
    });

    const res = await apiRequest<BackendMediaAsset>(
      `/admin/media/upload?${params.toString()}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': contentType,
        },
        body: file,
      }
    );

    return res.data;
  },

  async deleteMedia(id: string) {
    const res = await apiRequest<{ deleted: boolean; id: string }>(
      `/admin/media/${id}?force=true`,
      { method: 'DELETE' }
    );
    return res.data;
  },
};

export const publicApi = {
  async getSiteContent() {
    const res = await apiRequest<PublicSiteContentResponse>('/public/site-content');
    return res.data;
  },

  async getReviews(params = '?page=1&limit=100') {
    const res = await apiRequest<BackendReview[]>(`/public/reviews${params}`);
    return res.data;
  },

  async submitReview(payload: {
    reviewerName: string;
    reviewerCountry?: string;
    rating: number;
    reviewText: string;
    bookingReference?: string;
  }) {
    const res = await apiRequest<BackendReview>('/public/reviews', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async getFaqs() {
    const res = await apiRequest<BackendFAQ[]>('/public/faqs');
    return res.data;
  },

  async submitBooking(payload: PublicBookingInput) {
    const res = await apiRequest<PublicBookingResponse>('/public/bookings', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async submitCustomTour(payload: PublicCustomTourInput) {
    const res = await apiRequest<PublicCustomTourResponse>('/public/custom-tours', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async submitContact(payload: PublicContactInput) {
    const res = await apiRequest<{ id: string; createdAt: string }>('/public/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return res.data;
  },
};
