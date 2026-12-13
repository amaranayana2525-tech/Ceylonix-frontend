'use client';

import React from 'react';
import { Plus, Trash2, ArrowUp, ArrowDown } from 'lucide-react';
import type { ItineraryStep } from '@/types';
import { inputBaseClasses } from '@/components/ui/FormField';

interface ItineraryEditorProps {
  days: ItineraryStep[];
  onChange: (next: ItineraryStep[]) => void;
  mode?: 'package' | 'day-tour';
}

export function ItineraryEditor({
  days,
  onChange,
  mode = 'package',
}: ItineraryEditorProps) {
  const addStep = () => {
    const nextNum = days.length + 1;
    onChange([
      ...days,
      {
        day: mode === 'package' ? nextNum : undefined,
        time: mode === 'day-tour' ? '12:00 PM' : undefined,
        title: mode === 'package' ? `Day ${nextNum} Experience` : `Stop ${nextNum}`,
        location: 'Sri Lanka',
        route: mode === 'package' ? 'Transfer & Sightseeing' : undefined,
        distance: mode === 'package' ? '90 km' : undefined,
        overnight: mode === 'package' ? 'Boutique Hotel' : undefined,
        description: '',
      },
    ]);
  };

  const updateStep = (idx: number, patch: Partial<ItineraryStep>) => {
    onChange(days.map((d, i) => (i === idx ? { ...d, ...patch } : d)));
  };

  const removeStep = (idx: number) => {
    const filtered = days
      .filter((_, i) => i !== idx)
      .map((d, i) => (mode === 'package' ? { ...d, day: i + 1 } : d));
    onChange(filtered);
  };

  const moveStep = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= days.length) return;
    const copy = [...days];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    onChange(copy.map((d, i) => (mode === 'package' ? { ...d, day: i + 1 } : d)));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-outline">
          {days.length} {mode === 'package' ? 'Itinerary Days' : 'Timed Stages'}
        </span>
        <button
          type="button"
          onClick={addStep}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-xs font-bold text-white hover:bg-tertiary transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>Add {mode === 'package' ? 'Day' : 'Stage'}</span>
        </button>
      </div>

      <div className="space-y-3">
        {days.map((step, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-outline-variant/60 bg-surface p-4 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-lg bg-primary px-2.5 py-1 text-xs font-bold text-white">
                {mode === 'package'
                  ? `Day ${String(idx + 1).padStart(2, '0')}`
                  : step.time || `Stage ${idx + 1}`}
              </span>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveStep(idx, -1)}
                  aria-label="Move up"
                  className="rounded p-1.5 text-outline hover:bg-white disabled:opacity-30"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  disabled={idx === days.length - 1}
                  onClick={() => moveStep(idx, 1)}
                  aria-label="Move down"
                  className="rounded p-1.5 text-outline hover:bg-white disabled:opacity-30"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => removeStep(idx)}
                  aria-label="Remove item"
                  className="rounded p-1.5 text-error hover:bg-error-container/50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {mode === 'day-tour' && (
                <input
                  type="text"
                  value={step.time || ''}
                  onChange={(e) => updateStep(idx, { time: e.target.value })}
                  placeholder="Time (e.g. 09:00 AM)"
                  className={inputBaseClasses}
                />
              )}
              <input
                type="text"
                value={step.title}
                onChange={(e) => updateStep(idx, { title: e.target.value })}
                placeholder="Title"
                className={`${inputBaseClasses} ${mode === 'package' ? 'sm:col-span-2' : ''}`}
              />
              <input
                type="text"
                value={mode === 'package' ? step.route || '' : step.location || ''}
                onChange={(e) =>
                  updateStep(
                    idx,
                    mode === 'package'
                      ? { route: e.target.value, location: e.target.value }
                      : { location: e.target.value }
                  )
                }
                placeholder={mode === 'package' ? 'Route (e.g. Kandy → Ella)' : 'Location'}
                className={inputBaseClasses}
              />
            </div>

            {mode === 'package' && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={step.distance || ''}
                  onChange={(e) => updateStep(idx, { distance: e.target.value })}
                  placeholder="Distance & Drive Time (e.g. 148 km · ~3 hrs)"
                  className={inputBaseClasses}
                />
                <input
                  type="text"
                  value={step.overnight || ''}
                  onChange={(e) => updateStep(idx, { overnight: e.target.value })}
                  placeholder="Overnight Stay Location"
                  className={inputBaseClasses}
                />
              </div>
            )}

            <textarea
              rows={2}
              value={step.description}
              onChange={(e) => updateStep(idx, { description: e.target.value })}
              placeholder="Detailed day highlights and chauffeur logistics..."
              className={inputBaseClasses}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
