'use client';

import React from 'react';
import Link from 'next/link';
import { Award, CheckCircle2, ArrowRight } from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SafeImage } from '@/components/ui/SafeImage';
import { IMAGES } from '@/data/images';

export default function AboutPage() {
  const { siteContent, settings } = useAdminStore();

  return (
    <div className="flex flex-col w-full">
      <section className="bg-tertiary text-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About Me' }]} />
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-champagne">
              <Award className="h-3.5 w-3.5" />
              {siteContent.driverTitle || 'Owner & SLTDA Licensed Chauffeur-Guide'}
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold leading-tight">
              {siteContent.aboutHeadline}
            </h1>
            <p className="text-sm sm:text-base text-primary-fixed leading-relaxed">
              {siteContent.aboutStory}
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl shadow-modal border border-champagne/30">
              <SafeImage
                src={siteContent.aboutImageUrl || IMAGES.aboutLuxurySuvTeaHills}
                alt="Ceylonix Drive private tour vehicle in Sri Lanka highlands"
                fallbackTitle="Ceylonix Drive Heritage"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 space-y-12">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { value: '1-on-1', label: 'Direct Owner & Driver' },
            { value: '100%', label: 'Private Air-Conditioned Car' },
            { value: 'SLTDA', label: settings.sltdaRegNumber },
            { value: '24/7', label: 'Personal WhatsApp Care' },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl card-surface p-6 text-center">
              <p className="font-serif text-3xl sm:text-4xl font-semibold text-primary tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-outline">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 items-center">
          <div className="overflow-hidden rounded-2xl card-surface">
            <SafeImage
              src={siteContent.driverPhotoUrl || IMAGES.aboutChauffeurCoastal}
              alt={siteContent.driverName || 'Ceylonix Drive owner and chauffeur'}
              fallbackTitle={siteContent.driverName || 'Owner & Chauffeur'}
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-secondary">
              {siteContent.driverName || 'Your Personal Island Host'}
            </span>
            <h2 className="font-serif text-3xl font-semibold text-tertiary">
              More Than a Driver — Your Personal Sri Lanka Host
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Every tour is personally driven and hosted by me from airport pickup to departure drop-off. You get local insight into Sri Lanka’s heritage, hidden scenic viewpoints, safe highland driving, and complete flexibility along the route.
            </p>
            <ul className="space-y-2.5 text-sm text-tertiary">
              {[
                'Direct communication with your driver before and throughout your journey',
                'Full passenger liability insurance & daily cleaned air-conditioned vehicle',
                'Transparent pricing including highway tolls, fuel, and driver accommodation',
              ].map((pt) => (
                <li key={pt} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-secondary shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/customize-tour"
                className="inline-flex items-center gap-2 rounded-lg bg-primary-container px-5 py-3 text-xs font-bold text-white shadow-cta-blue"
              >
                <span>Plan Your Custom Tour</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/reviews"
                className="inline-flex items-center gap-2 rounded-lg border border-outline-variant px-5 py-3 text-xs font-bold text-tertiary hover:bg-surface-container-low"
              >
                <span>Read Guest Reviews</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-outline-variant px-5 py-3 text-xs font-bold text-tertiary hover:bg-surface-container-low"
              >
                <span>Contact Me Directly</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
