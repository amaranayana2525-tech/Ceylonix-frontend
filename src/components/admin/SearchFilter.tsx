'use client';

import React from 'react';
import { Search, X } from 'lucide-react';

export interface FilterConfig {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { label: string; value: string }[];
}

interface SearchFilterProps {
  search: string;
  onSearchChange: (val: string) => void;
  placeholder?: string;
  filters?: FilterConfig[];
  onReset?: () => void;
}

export function SearchFilter({
  search,
  onSearchChange,
  placeholder = 'Search...',
  filters = [],
  onReset,
}: SearchFilterProps) {
  const hasActive = Boolean(search) || filters.some((f) => f.value !== 'all' && f.value !== '');

  return (
    <div className="flex flex-col gap-3 rounded-xl bg-white p-3.5 card-surface sm:flex-row sm:items-center sm:flex-wrap">
      <div className="relative flex-1 min-w-[200px]">
        <Search className="h-4 w-4 text-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-lg border border-outline-variant/70 bg-surface pl-9 pr-3 py-2 text-xs sm:text-sm text-on-surface placeholder:text-outline focus:border-primary-container focus:bg-white focus:outline-none"
        />
      </div>

      {filters.map((filter) => (
        <select
          key={filter.label}
          aria-label={filter.label}
          value={filter.value}
          onChange={(e) => filter.onChange(e.target.value)}
          className="rounded-lg border border-outline-variant/70 bg-surface px-3 py-2 text-xs sm:text-sm font-semibold text-tertiary focus:border-primary-container focus:bg-white focus:outline-none"
        >
          {filter.options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ))}

      {hasActive && onReset && (
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 rounded-lg border border-outline-variant px-3 py-2 text-xs font-semibold text-on-surface-variant hover:bg-surface-container-low"
        >
          <X className="h-3.5 w-3.5" />
          <span>Reset</span>
        </button>
      )}
    </div>
  );
}
