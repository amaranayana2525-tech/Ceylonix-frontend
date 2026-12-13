'use client';

import React from 'react';
import Link from 'next/link';
import {
  Star,
  ShieldCheck,
  BadgeCheck,
  ReceiptText,
  Headphones,
  Compass,
  PlaneLanding,
  ArrowRight,
  CheckCircle2,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useCurrency } from '@/context/CurrencyContext';
import { INITIAL_DESTINATIONS } from '@/data/destinations';
import { IMAGES } from '@/data/images';
import { BookingSearch } from '@/components/public/BookingSearch';
import { TourCard } from '@/components/public/TourCard';
import { PackageCard } from '@/components/public/PackageCard';
import { DestinationCard } from '@/components/public/DestinationCard';
import { FAQAccordion } from '@/components/public/FAQAccordion';
import { SafeImage } from '@/components/ui/SafeImage';

export default function HomePage() {
  const { dayTours, tourPackages, transferRoutes, reviews, faqs, siteContent } = useAdminStore();
  const { formatPrice } = useCurrency();

  const publishedDayTours = dayTours.filter((t) => t.published).slice(0, 4);
  const publishedPackages = tourPackages.filter((p) => p.published).slice(0, 3);
  const featuredTransfers = transferRoutes.filter((r) => r.active).slice(0, 6);
  const approvedReviews = reviews.filter((r) => r.status === 'approved').slice(0, 3);

  return (
    <div className="flex flex-col w-full">
      {/* 1. CINEMATIC HERO SECTION + FLOATING BOOKING SEARCH */}
      <section className="relative w-full -mt-20 pt-28 pb-16 lg:pb-24 bg-slate-950 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${siteContent.heroImageUrl || IMAGES.heroSigiriyaDawn}')`,
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/50" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-surface via-surface/75 to-transparent pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-black/30 backdrop-blur-md px-4 py-1.5 text-xs font-semibold text-white mb-6 border border-white/20">
            <div className="flex items-center gap-0.5 text-champagne">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} className="h-3.5 w-3.5 fill-champagne" />
              ))}
            </div>
            <span>{siteContent.heroEyebrow}</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-semibold text-white max-w-4xl tracking-tight leading-[1.12] mb-5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
            {siteContent.heroTitle || (
              <>
                Discover the <span className="italic font-normal text-secondary-container">Magic</span> of Sri Lanka
              </>
            )}
          </h1>

          <p className="text-lg sm:text-xl font-medium text-white/95 max-w-2xl mb-3 drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
            {siteContent.heroSubtitle}
          </p>

          <p className="text-sm sm:text-base text-white/90 max-w-2xl mb-9 leading-relaxed drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
            {siteContent.heroDescription}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <Link
              href="/tour-packages"
              className="inline-flex items-center gap-2 rounded-lg bg-secondary-container px-7 py-3.5 text-sm font-bold text-on-secondary-fixed shadow-lg hover:bg-secondary-fixed transition-all hover:-translate-y-0.5"
            >
              <span>Explore Curated Tours</span>
              <Compass className="h-4 w-4" />
            </Link>
            <Link
              href="/airport-transfers"
              className="inline-flex items-center gap-2 rounded-lg bg-black/30 backdrop-blur-md border border-white/25 px-6 py-3.5 text-sm font-semibold text-white hover:bg-black/45 transition-all"
            >
              <PlaneLanding className="h-4 w-4 text-champagne" />
              <span>Book Airport VIP Transfer</span>
            </Link>
          </div>

          <BookingSearch />
        </div>
      </section>

      {/* 2. TRUST & VALUE PROPOSITION PILLARS */}
      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: <ShieldCheck className="h-6 w-6" />,
              title: '100% Private & Exclusive',
              desc: 'Your own modern, climate-controlled vehicle with dedicated chauffeur-guide exclusively for your travel party.',
              badge: 'No shared coaches',
            },
            {
              icon: <BadgeCheck className="h-6 w-6" />,
              title: 'Certified Chauffeur Guides',
              desc: 'SLTDA accredited, fluent English speakers, thoroughly vetted for defensive highland & expressway driving.',
              badge: 'Govt. licensed & vetted',
            },
            {
              icon: <ReceiptText className="h-6 w-6" />,
              title: 'Transparent Pricing',
              desc: 'Clear upfront fares. Includes all highway expressway tolls, fuel, vehicle parking, driver lodgings & insurance.',
              badge: 'Zero hidden fees',
            },
            {
              icon: <Headphones className="h-6 w-6" />,
              title: 'Direct Owner-Driver',
              desc: 'Chat directly with me on WhatsApp before and during your trip — no middlemen, agencies, or driver swaps.',
              badge: 'Personal 24/7 Care',
            },
          ].map((pillar) => (
            <div
              key={pillar.title}
              className="group rounded-2xl card-surface card-hover p-6 flex flex-col justify-between"
            >
              <div>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-surface-container text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  {pillar.icon}
                </div>
                <h2 className="font-sans text-lg font-bold text-tertiary mb-2">{pillar.title}</h2>
                <p className="text-sm text-on-surface-variant leading-relaxed">{pillar.desc}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-soft-grey flex items-center gap-1.5 text-xs font-bold text-secondary">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>{pillar.badge}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SERVICES OVERVIEW */}
      <section className="bg-soft-grey py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">
                Our Signature Services
              </span>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-tertiary">
                Crafted For The Discerning Island Voyager
              </h2>
            </div>
            <p className="max-w-md text-sm text-on-surface-variant">
              From seamless BIA airport arrivals to multi-week island odysseys, travel Sri Lanka at your own pace.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                badge: '24/7 Dispatch',
                title: 'Airport Transfers',
                desc: 'Direct fixed-fare pickups from Bandaranaike International Airport (BIA) with 60-min flight delay buffer.',
                image: IMAGES.biaAirportSedan,
                href: '/airport-transfers',
                cta: 'View Transfer Routes',
              },
              {
                badge: 'Private Day Trips',
                title: 'Curated Day Tours',
                desc: 'Explore Sigiriya, Galle Fort, Kandy, or Colombo in a single private day with return hotel drop-off.',
                image: IMAGES.galleFortLighthouse,
                href: '/day-tours',
                cta: 'Explore Day Tours',
              },
              {
                badge: 'Most Popular',
                title: 'Island Round Tours',
                desc: '5 to 14-day private chauffeur circuits uniting ancient kingdoms, tea highlands, safaris & coast.',
                image: IMAGES.ellaNineArch,
                href: '/tour-packages',
                cta: 'View Tour Packages',
              },
              {
                badge: 'Tailor-Made',
                title: 'Custom Bespoke Holidays',
                desc: 'Design every destination, boutique resort tier, and travel rhythm around your personal wishlist.',
                image: IMAGES.romanticTeaDinner,
                href: '/customize-tour',
                cta: 'Start Custom Builder',
              },
            ].map((srv) => (
              <Link
                key={srv.title}
                href={srv.href}
                className="group flex flex-col overflow-hidden rounded-2xl card-surface card-hover"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <SafeImage
                    src={srv.image}
                    alt={srv.title}
                    fallbackTitle={srv.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-tertiary/85 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-champagne">
                    {srv.badge}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-tertiary group-hover:text-primary transition-colors">
                      {srv.title}
                    </h3>
                    <p className="mt-2 text-sm text-on-surface-variant leading-relaxed">
                      {srv.desc}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                    <span>{srv.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. POPULAR DAY TOURS */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">
              Handpicked Private Excursions
            </span>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-tertiary">
              Popular Day Tours &amp; Excursions
            </h2>
          </div>
          <Link
            href="/day-tours"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
          >
            <span>Explore All Day Tours</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {publishedDayTours.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      </section>

      {/* 5. FEATURED MULTI-DAY PACKAGES */}
      <section className="bg-soft-grey py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">
              Signature Chauffeur Circuits
            </span>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-tertiary">
              Featured Sri Lanka Tour Packages
            </h2>
            <p className="mt-2 text-sm text-on-surface-variant">
              Private multi-day itineraries seamlessly balancing UNESCO heritage, misty hill country, leopard safaris, and tropical beaches.
            </p>
          </div>

          <div className="space-y-6">
            {publishedPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. POPULAR AIRPORT TRANSFER ROUTES TABLE */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-10 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">
              Bandaranaike Intl Airport (BIA / CMB)
            </span>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-tertiary">
              Fixed-Fare Airport VIP Transfers
            </h2>
          </div>
          <Link
            href="/airport-transfers"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
          >
            <span>View All 9 Airport Routes</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="overflow-hidden rounded-2xl card-surface">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="bg-soft-grey border-b border-outline-variant/50 text-[11px] font-bold uppercase tracking-wider text-tertiary/75">
                  <th className="px-5 py-3.5">Transfer Corridor</th>
                  <th className="px-5 py-3.5">Est. Duration</th>
                  <th className="px-5 py-3.5">Route Highway</th>
                  <th className="px-5 py-3.5">Sedan (1–3 Pax)</th>
                  <th className="px-5 py-3.5">KDH Van (4–8 Pax)</th>
                  <th className="px-5 py-3.5 text-right">Instant Quote</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-soft-grey text-sm">
                {featuredTransfers.map((route) => {
                  const sedan = route.vehicleRates[0]?.priceUsd ?? 35;
                  const van = route.vehicleRates[2]?.priceUsd ?? 55;
                  return (
                    <tr key={route.id} className="hover:bg-primary-container/[0.02]">
                      <td className="px-5 py-4 font-bold text-tertiary">{route.title}</td>
                      <td className="px-5 py-4 text-on-surface-variant">{route.travelTime}</td>
                      <td className="px-5 py-4 text-xs font-medium text-outline">
                        {route.highway}
                      </td>
                      <td className="px-5 py-4 font-bold text-primary tabular-nums">
                        {formatPrice(sedan)}
                      </td>
                      <td className="px-5 py-4 font-bold text-tertiary tabular-nums">
                        {formatPrice(van)}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <Link
                          href={`/airport-transfers/${route.slug}`}
                          className="inline-flex items-center gap-1 rounded-lg bg-primary-container px-4 py-1.5 text-xs font-bold text-white hover:bg-tertiary transition-colors"
                        >
                          Reserve
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. DESTINATION GALLERY */}
      <section className="bg-soft-grey py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">
                Across The Island
              </span>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-tertiary">
                Captivating Island Destinations
              </h2>
            </div>
            <Link
              href="/destinations"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
            >
              <span>All Destination Guides</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {INITIAL_DESTINATIONS.slice(0, 6).map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. WHY CHOOSE US — CHAUFFEUR EXCELLENCE */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 relative">
            <div className="overflow-hidden rounded-2xl shadow-modal">
              <SafeImage
                src={IMAGES.fleetLuxuryInterior}
                alt="Luxury private chauffeur vehicle interior"
                fallbackTitle="Executive Fleet"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:right-5 rounded-xl bg-tertiary p-4 text-white shadow-modal max-w-xs border border-champagne/30">
              <p className="text-xs font-bold text-champagne flex items-center gap-1.5">
                <Sparkles className="h-4 w-4" />
                Model Year 2022–2025 Fleet
              </p>
              <p className="mt-1 text-[11px] text-primary-fixed">
                Complimentary onboard 4G Wi-Fi, chilled mineral water, and spotless leather interiors.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">
                The Ceylonix Standard
              </span>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-tertiary">
                The Difference Is In Every Detail
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                {
                  num: '01',
                  title: 'Pristine Executive Fleet',
                  desc: 'Toyota Prado 4x4, Mercedes V-Class, Toyota KDH & hybrid sedans inspected before every trip.',
                },
                {
                  num: '02',
                  title: 'Fluent, Safe Chauffeurs',
                  desc: 'Uniformed English-speaking professionals trained in hospitality and defensive mountain driving.',
                },
                {
                  num: '03',
                  title: 'Travel At Your Own Pace',
                  desc: 'Stop whenever you want for tea estates, roadside king coconuts, or hidden coastal vistas.',
                },
                {
                  num: '04',
                  title: 'Direct Concierge Dispatch',
                  desc: 'Dedicated Colombo operations desk monitoring flights, expressways, and hotel handoffs.',
                },
              ].map((item) => (
                <div key={item.num} className="rounded-xl bg-white p-5 card-surface">
                  <span className="inline-block rounded bg-primary-fixed px-2 py-0.5 text-xs font-bold text-primary">
                    {item.num}
                  </span>
                  <h3 className="mt-2 font-sans text-base font-bold text-tertiary">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-on-surface-variant">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. HOW BOOKING WORKS */}
      <section className="bg-soft-grey py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">
              Effortless Process
            </span>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-tertiary">
              How Your Journey Begins
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: '1', title: 'Select Route or Tour', desc: 'Pick an airport transfer, day tour, package, or build a custom route.' },
              { step: '2', title: 'Receive Instant Quote', desc: 'Get clear fixed pricing in USD, LKR, or EUR with zero hidden surcharges.' },
              { step: '3', title: 'Chauffeur & Fleet Assigned', desc: 'Receive your vetted driver’s photo, SLTDA badge, and vehicle details prior to arrival.' },
              { step: '4', title: 'Enjoy VIP Island Travel', desc: 'Meet your chauffeur at BIA or your hotel and explore Sri Lanka effortlessly.' },
            ].map((item) => (
              <div key={item.step} className="rounded-2xl bg-white p-6 card-surface">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-4 font-serif text-lg font-semibold text-tertiary">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-on-surface-variant">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. MEET YOUR CHAUFFEUR & HOST */}
      <section className="mx-auto w-full max-w-7xl px-4 pt-12 pb-6 sm:px-6 lg:px-10">
        <div className="rounded-3xl bg-white p-6 sm:p-10 card-surface grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-outline-variant/40">
            <SafeImage
              src={siteContent.driverPhotoUrl || IMAGES.aboutChauffeurCoastal}
              alt={siteContent.driverName || 'Your Personal Chauffeur & Host'}
              fallbackTitle={siteContent.driverName || 'Owner & Chauffeur'}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block rounded-full bg-secondary-fixed px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-on-secondary-fixed">
              {siteContent.driverTitle || 'Owner & SLTDA Licensed Chauffeur-Guide'}
            </span>
            <h2 className="font-serif text-3xl font-semibold text-tertiary">
              {siteContent.aboutHeadline}
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
              {siteContent.aboutStory}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-lg bg-primary-container px-5 py-2.5 text-xs font-bold text-white shadow-cta-blue hover:bg-tertiary transition-colors"
              >
                <span>Meet Your Chauffeur</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/reviews"
                className="inline-flex items-center gap-2 rounded-lg border border-outline-variant px-5 py-2.5 text-xs font-bold text-tertiary hover:bg-surface-container-low"
              >
                <span>Read Guest Reviews</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 11. CUSTOM TOUR PROMOTIONAL BANNER */}
      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-10">
        <div className="rounded-3xl bg-tertiary p-8 sm:p-12 text-white relative overflow-hidden shadow-modal">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-champagne/15 blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-champagne">
                Craft Your Own Pace
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
                Want a Tailor-Made Sri Lankan Journey?
              </h2>
              <p className="text-sm sm:text-base text-primary-fixed leading-relaxed">
                From secluded tea-planter bungalows in Nuwara Eliya to whale-watching villas in Mirissa—design your dream multi-day circuit with our 6-step custom tour builder.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/customize-tour"
                className="inline-flex items-center gap-2 rounded-lg bg-secondary px-6 py-3.5 text-sm font-bold text-white hover:bg-sunset-gold transition-colors"
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>Design My Custom Tour</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-white/15 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/25 transition-colors"
              >
                <span>Speak to Travel Designer</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 11. CUSTOMER REVIEWS */}
      <section className="bg-soft-grey py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">
              Verified Guest Stories
            </span>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-tertiary">
              Trusted by Global Travelers
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {approvedReviews.map((rev) => (
              <article key={rev.id} className="rounded-2xl bg-white p-6 card-surface flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 text-champagne mb-3">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-champagne" />
                    ))}
                  </div>
                  <p className="text-sm italic leading-relaxed text-on-surface-variant">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>
                <div className="mt-5 border-t border-soft-grey pt-4">
                  <p className="text-sm font-bold text-tertiary">{rev.customerName}</p>
                  <p className="text-xs text-outline">
                    {rev.country} · {rev.tourTitle}
                  </p>
                </div>
              </article>
            ))}
          </div>
          <div className="text-center pt-2">
            <Link
              href="/reviews"
              className="inline-flex items-center gap-2 rounded-lg bg-primary-container px-6 py-3 text-sm font-bold text-white shadow-cta-blue hover:bg-tertiary transition-colors"
            >
              <span>Read All Reviews &amp; Write Yours</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 12. FAQ SECTION */}
      <section className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 lg:px-10 space-y-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">
            Travel Clarity
          </span>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-tertiary">
            Frequently Asked Questions
          </h2>
        </div>

        <FAQAccordion items={faqs.slice(0, 4)} />

        <div className="text-center">
          <Link
            href="/faq"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
          >
            <span>View Full FAQ &amp; Travel Guide</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
