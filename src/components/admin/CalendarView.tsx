'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Car, Calendar as CalIcon } from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { cn } from '@/lib/utils';

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function CalendarView() {
  const { bookings, vehicles } = useAdminStore();
  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState(0); // January 2026 matches mock dates
  const [serviceFilter, setServiceFilter] = useState('all');

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay();

  const filteredBookings = bookings.filter(
    (b) => serviceFilter === 'all' || b.serviceType === serviceFilter
  );

  const prevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear((y) => y - 1);
    } else {
      setMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear((y) => y + 1);
    } else {
      setMonth((m) => m + 1);
    }
  };

  const getEventsForDay = (day: number) => {
    const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return filteredBookings.filter((b) => iso >= b.startDate && iso <= b.endDate);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-5 card-surface">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={prevMonth}
            aria-label="Previous month"
            className="rounded-lg border border-outline-variant p-2 hover:bg-surface-container-low"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-2 min-w-[170px] justify-center">
            <CalIcon className="h-4 w-4 text-secondary" />
            <h2 className="font-serif text-xl font-semibold text-tertiary">
              {MONTH_NAMES[month]} {year}
            </h2>
          </div>
          <button
            type="button"
            onClick={nextMonth}
            aria-label="Next month"
            className="rounded-lg border border-outline-variant p-2 hover:bg-surface-container-low"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {['all', 'Multi-Day Package', 'Day Tour', 'Airport Transfer', 'Custom Tour'].map(
            (cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setServiceFilter(cat)}
                className={cn(
                  'rounded-lg px-3 py-1.5 text-xs font-bold transition-colors',
                  serviceFilter === cat
                    ? 'bg-primary text-white'
                    : 'bg-surface-container-low text-on-surface-variant hover:text-tertiary'
                )}
              >
                {cat === 'all' ? 'All Operations' : cat}
              </button>
            )
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-9 rounded-2xl bg-white p-4 sm:p-5 card-surface overflow-x-auto">
          <div className="min-w-[680px]">
            <div className="grid grid-cols-7 gap-2 pb-2 text-center text-[11px] font-bold uppercase tracking-wider text-outline">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                <div key={d}>{d}</div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-2">
              {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
                <div key={`pad-${idx}`} className="min-h-[104px] rounded-xl bg-surface/50" />
              ))}

              {Array.from({ length: daysInMonth }).map((_, idx) => {
                const day = idx + 1;
                const events = getEventsForDay(day);
                return (
                  <div
                    key={day}
                    className="min-h-[104px] rounded-xl border border-outline-variant/40 bg-surface p-2 space-y-1"
                  >
                    <span className="inline-block text-xs font-bold text-tertiary tabular-nums">
                      {day}
                    </span>
                    <div className="space-y-1">
                      {events.slice(0, 3).map((ev) => (
                        <Link
                          key={ev.id}
                          href={`/admin/bookings/${ev.id}`}
                          className={cn(
                            'block truncate rounded px-1.5 py-0.5 text-[10px] font-bold transition-opacity hover:opacity-80',
                            ev.status === 'confirmed'
                              ? 'bg-[#EBF7EE] text-[#1E7E34]'
                              : ev.status === 'in-progress'
                                ? 'bg-[#EBF2FC] text-[#0A45AB]'
                                : 'bg-[#FEF6E7] text-[#C78F38]'
                          )}
                          title={`${ev.reference} · ${ev.customerName} (${ev.vehicleName})`}
                        >
                          {ev.customerName.split(' ')[0]} · {ev.serviceType.split(' ')[0]}
                        </Link>
                      ))}
                      {events.length > 3 && (
                        <span className="block text-[10px] font-bold text-primary">
                          +{events.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Fleet Roster Availability Panel */}
        <aside className="xl:col-span-3 rounded-2xl bg-white p-5 card-surface space-y-4">
          <h3 className="font-serif text-lg font-semibold text-tertiary">
            Fleet Roster Status
          </h3>
          <div className="space-y-3">
            {vehicles.map((v) => (
              <div
                key={v.id}
                className="rounded-xl border border-outline-variant/50 bg-surface p-3 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-tertiary flex items-center gap-1.5 truncate">
                    <Car className="h-3.5 w-3.5 text-primary shrink-0" />
                    {v.name}
                  </span>
                  <StatusBadge status={v.status} />
                </div>
                <p className="text-[11px] text-outline">
                  {v.registration} · Driver: {v.assignedDriver || 'Standby'}
                </p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
