import React from 'react';
import { CalendarView } from '@/components/admin/CalendarView';

export default function AdminCalendarPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-tertiary">
          Availability &amp; Dispatch Calendar
        </h1>
        <p className="text-sm text-on-surface-variant">
          Track scheduled multi-day circuits, airport transfers, and fleet unit availability across Sri Lanka.
        </p>
      </div>
      <CalendarView />
    </div>
  );
}
