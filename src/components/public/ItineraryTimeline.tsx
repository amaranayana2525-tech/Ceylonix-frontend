'use client';

import React, { useState } from 'react';
import { ChevronDown, MapPin, Sparkles, Clock } from 'lucide-react';
import type { ItineraryStep } from '@/types';
import { cn } from '@/lib/utils';

interface ItineraryTimelineProps {
  steps: ItineraryStep[];
  mode?: 'day-tour' | 'package';
}

export function ItineraryTimeline({ steps, mode = 'day-tour' }: ItineraryTimelineProps) {
  const [openIndices, setOpenIndices] = useState<number[]>(() =>
    mode === 'day-tour' ? steps.map((_, idx) => idx) : [0]
  );

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const expandAll = () => setOpenIndices(steps.map((_, idx) => idx));
  const collapseAll = () => setOpenIndices([]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-outline">
          {steps.length} Curated {mode === 'package' ? 'Days' : 'Stages'}
        </span>
        <div className="flex items-center gap-3 text-xs font-semibold text-primary">
          <button type="button" onClick={expandAll} className="hover:underline">
            Expand All
          </button>
          <span className="text-outline-variant">|</span>
          <button type="button" onClick={collapseAll} className="hover:underline">
            Collapse All
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {steps.map((step, idx) => {
          const isOpen = openIndices.includes(idx);
          const badgeLabel =
            mode === 'package'
              ? `Day ${String(step.day ?? idx + 1).padStart(2, '0')}`
              : step.time || `Stop ${idx + 1}`;

          return (
            <div
              key={`${step.title}-${idx}`}
              className="overflow-hidden rounded-2xl card-surface transition-all"
            >
              <button
                type="button"
                onClick={() => toggleIndex(idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-surface-container-low/60 transition-colors"
              >
                <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-xs font-bold text-white tabular-nums">
                    {mode === 'day-tour' && <Clock className="h-3 w-3 text-champagne" />}
                    {badgeLabel}
                  </span>
                  <div className="min-w-0">
                    <h4 className="font-serif text-lg font-semibold text-tertiary leading-snug">
                      {step.title}
                    </h4>
                    <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-on-surface-variant">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-secondary" />
                        {step.route || step.location}
                      </span>
                      {step.distance && <span>• {step.distance}</span>}
                      {step.overnight && (
                        <span className="font-semibold text-primary">
                          • Overnight: {step.overnight}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <ChevronDown
                  className={cn(
                    'h-5 w-5 shrink-0 text-outline transition-transform duration-200',
                    isOpen && 'rotate-180 text-primary'
                  )}
                />
              </button>

              {isOpen && (
                <div className="border-t border-outline-variant/40 bg-surface px-5 py-4 space-y-3">
                  <p className="text-sm leading-relaxed text-on-surface-variant">
                    {step.description}
                  </p>

                  {step.highlights && step.highlights.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {step.highlights.map((h) => (
                        <span
                          key={h}
                          className="inline-flex items-center gap-1 rounded-full bg-white border border-outline-variant/60 px-3 py-1 text-xs font-semibold text-tertiary"
                        >
                          <Sparkles className="h-3 w-3 text-secondary" />
                          {h}
                        </span>
                      ))}
                    </div>
                  )}

                  {step.tip && (
                    <div className="rounded-xl bg-secondary-fixed/50 border border-secondary/25 px-4 py-2.5 text-xs font-medium text-on-secondary-fixed">
                      {step.tip}
                    </div>
                  )}

                  {step.optionalUpgrade && (
                    <div className="rounded-xl bg-primary-fixed/40 border border-primary/20 px-4 py-2.5 text-xs font-semibold text-primary">
                      Optional Upgrade: {step.optionalUpgrade}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
