import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

interface IncludedExcludedListProps {
  inclusions: string[];
  exclusions: string[];
}

export function IncludedExcludedList({
  inclusions,
  exclusions,
}: IncludedExcludedListProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div className="rounded-2xl card-surface p-6">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EBF7EE] text-[#1E7E34]">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <h3 className="font-serif text-xl font-semibold text-tertiary">
            What Is Included
          </h3>
        </div>
        <ul className="space-y-3">
          {inclusions.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-on-surface-variant">
              <CheckCircle2 className="h-4 w-4 text-[#1E7E34] shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl card-surface p-6">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FDEBEB] text-[#D93025]">
            <XCircle className="h-5 w-5" />
          </div>
          <h3 className="font-serif text-xl font-semibold text-tertiary">
            What Is Excluded
          </h3>
        </div>
        <ul className="space-y-3">
          {exclusions.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-on-surface-variant">
              <XCircle className="h-4 w-4 text-[#D93025] shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
