'use client';

import React, { useState, useEffect } from 'react';
import { Expand, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { SafeImage } from '@/components/ui/SafeImage';

interface ImageGalleryProps {
  images: string[];
  title: string;
  badge?: string;
}

export function ImageGallery({ images, title, badge }: ImageGalleryProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const safeImages = images.length > 0 ? images : ['/images/hero-highlands.png'];

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight')
        setLightboxIdx((prev) => (prev === null ? 0 : (prev + 1) % safeImages.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((prev) =>
          prev === null ? 0 : (prev - 1 + safeImages.length) % safeImages.length
        );
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, safeImages.length]);

  return (
    <>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-4 md:grid-rows-2">
        <button
          type="button"
          onClick={() => setLightboxIdx(0)}
          className="group relative aspect-[16/10] md:aspect-auto md:col-span-2 md:row-span-2 md:min-h-[380px] overflow-hidden rounded-2xl text-left focus:outline-none"
        >
          <SafeImage
            src={safeImages[0]}
            alt={`${title} main view`}
            fallbackTitle={title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-tertiary/80 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-white">
            {badge && (
              <span className="inline-block rounded-full bg-secondary px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white mb-2">
                {badge}
              </span>
            )}
            <p className="font-serif text-xl font-semibold">{title}</p>
          </div>
        </button>

        {safeImages.slice(1, 5).map((img, i) => {
          const actualIdx = i + 1;
          const isLastVisible = i === 3 || actualIdx === safeImages.length - 1;
          return (
            <button
              key={`${img}-${actualIdx}`}
              type="button"
              onClick={() => setLightboxIdx(actualIdx)}
              className="group relative aspect-[16/10] md:aspect-auto md:min-h-[184px] overflow-hidden rounded-2xl text-left focus:outline-none"
            >
              <SafeImage
                src={img}
                alt={`${title} gallery ${actualIdx + 1}`}
                fallbackTitle={title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {isLastVisible && (
                <div className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-tertiary/65 via-transparent to-transparent p-3">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-bold text-tertiary shadow-sm">
                    <Expand className="h-3.5 w-3.5 text-primary" />
                    View All {safeImages.length} Photos
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} photo gallery`}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-tertiary/90 backdrop-blur-md p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close gallery"
            className="absolute top-5 right-5 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx - 1 + safeImages.length) % safeImages.length);
            }}
            aria-label="Previous photo"
            className="absolute left-4 sm:left-8 rounded-full bg-white/15 p-3 text-white hover:bg-white/25 transition-colors"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div
            className="relative max-h-[82vh] max-w-5xl w-full overflow-hidden rounded-2xl bg-black/40"
            onClick={(e) => e.stopPropagation()}
          >
            <SafeImage
              src={safeImages[lightboxIdx]}
              alt={`${title} photo ${lightboxIdx + 1}`}
              fallbackTitle={title}
              className="mx-auto max-h-[78vh] w-auto object-contain"
            />
            <div className="bg-tertiary/90 px-5 py-3 text-center text-xs font-semibold text-champagne">
              {title} — Photo {lightboxIdx + 1} of {safeImages.length}
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % safeImages.length);
            }}
            aria-label="Next photo"
            className="absolute right-4 sm:right-8 rounded-full bg-white/15 p-3 text-white hover:bg-white/25 transition-colors"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </>
  );
}
