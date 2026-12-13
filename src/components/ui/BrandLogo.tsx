import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface BrandLogoProps {
  href?: string;
  variant?: 'light' | 'dark';
  subtitle?: string;
  size?: 'sm' | 'md' | 'lg';
  compact?: boolean;
  className?: string;
}

/**
 * Preserves the exact original Ceylonix Drive circular emblem without cropping or recoloring.
 */
export function BrandLogo({
  href = '/',
  variant = 'light',
  subtitle = 'Sri Lanka Tours',
  size = 'md',
  compact = false,
  className,
}: BrandLogoProps) {
  const dim =
    size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';

  const content = (
    <div className={cn('inline-flex items-center gap-3 shrink-0', className)}>
      <div
        className={cn(
          'rounded-full shrink-0 overflow-hidden bg-white p-0.5 shadow-sm ring-1',
          variant === 'dark' ? 'ring-champagne/50' : 'ring-outline-variant/60',
          dim
        )}
      >
        <img
          src="/images/ceylonix-logo.png"
          alt="Ceylonix Drive Official Logo"
          className="h-full w-full object-contain"
        />
      </div>
      {!compact && (
        <div className="flex flex-col text-left">
          <span
            className={cn(
              'font-sans text-base sm:text-lg font-bold tracking-tight leading-tight',
              variant === 'dark' ? 'text-white' : 'text-primary'
            )}
          >
            CEYLONIX DRIVE
          </span>
          <span
            className={cn(
              'text-[10px] font-bold tracking-[0.16em] uppercase',
              variant === 'dark' ? 'text-champagne' : 'text-secondary'
            )}
          >
            {subtitle}
          </span>
        </div>
      )}
    </div>
  );

  if (!href) return content;

  return (
    <Link href={href} className="focus:outline-none">
      {content}
    </Link>
  );
}
