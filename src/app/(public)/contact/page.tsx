'use client';

import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ContactForm } from '@/components/public/ContactForm';
import { getWhatsAppUrl } from '@/lib/utils';

export default function ContactPage() {
  const { siteContent } = useAdminStore();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10 space-y-10">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact Us' }]} />

      <div className="max-w-3xl space-y-3">
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">
          Direct Owner &amp; Chauffeur Contact
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-tertiary">
          Message Me Directly
        </h1>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
          Reach me directly on WhatsApp, phone, or email for airport transfers, day excursions, or custom multi-day Sri Lanka itineraries.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl card-surface p-6 space-y-4">
            <h2 className="font-serif text-xl font-semibold text-tertiary">
              Direct Pickup &amp; Contact Details
            </h2>
            <div className="space-y-4 text-sm text-on-surface-variant">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-tertiary">Base Location</p>
                  <p>{siteContent.colomboAddress}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-tertiary">Airport Arrival Meet &amp; Greet</p>
                  <p>{siteContent.airportCounter}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-secondary shrink-0" />
                <div>
                  <p className="font-bold text-tertiary">Phone / Direct Call</p>
                  <a
                    href={`tel:${siteContent.conciergePhone.replace(/\s+/g, '')}`}
                    className="text-primary font-semibold hover:underline"
                  >
                    {siteContent.conciergePhone}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-secondary shrink-0" />
                <div>
                  <p className="font-bold text-tertiary">Email</p>
                  <a
                    href={`mailto:${siteContent.conciergeEmail}`}
                    className="text-primary font-semibold hover:underline"
                  >
                    {siteContent.conciergeEmail}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <p className="font-bold text-tertiary">Availability</p>
                  <p>24/7 for Airport Pickups &amp; WhatsApp Messages (SLT)</p>
                </div>
              </div>
            </div>

            <a
              href={getWhatsAppUrl(
                'Hello Ceylonix Drive, I have a question about a Sri Lanka journey.',
                siteContent.whatsappNumber
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-tertiary px-5 py-3 text-sm font-bold text-white hover:bg-primary transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-champagne" />
              <span>Chat on WhatsApp Now</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
