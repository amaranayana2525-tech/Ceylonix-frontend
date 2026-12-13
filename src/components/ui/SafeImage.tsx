'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
}

/**
 * Renders external Stitch imagery or local static images with graceful fallback
 * so no broken image icon ever appears if an external host fails.
 */
export function SafeImage({
  src,
  alt,
  className,
  fallbackTitle,
  loading = 'lazy',
  ...rest
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackTitle || 'Ceylonix Drive'}
        className={cn(
          'flex flex-col items-center justify-center bg-gradient-to-br from-tertiary via-primary to-primary-container text-white p-4 text-center',
          className
        )}
      >
        <span className="font-serif text-sm font-semibold tracking-wide text-champagne">
          CEYLONIX DRIVE
        </span>
        {(fallbackTitle || alt) && (
          <span className="mt-1 text-xs text-primary-fixed line-clamp-2 max-w-[220px]">
            {fallbackTitle || alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt || 'Ceylonix Drive Sri Lanka Tours'}
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}
