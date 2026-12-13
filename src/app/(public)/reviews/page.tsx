'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Star,
  MessageSquarePlus,
  CheckCircle2,
  ExternalLink,
  MessageSquareQuote,
} from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useToast } from '@/context/ToastContext';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Modal } from '@/components/ui/Modal';
import { FormField, inputBaseClasses } from '@/components/ui/FormField';
import { ApiError, publicApi } from '@/services/apiClient';
import { cn } from '@/lib/utils';

function ReviewsPageContent() {
  const searchParams = useSearchParams();
  const { reviews, siteContent } = useAdminStore();
  const { showToast } = useToast();

  const refFromQuery = searchParams.get('ref') || '';

  const [filter, setFilter] = useState<'all' | '5star' | 'replied'>('all');
  const [modalOpen, setModalOpen] = useState(Boolean(refFromQuery));
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const [reviewerName, setReviewerName] = useState('');
  const [reviewerCountry, setReviewerCountry] = useState('');
  const [rating, setRating] = useState(5);
  const [bookingReference, setBookingReference] = useState(refFromQuery);
  const [reviewText, setReviewText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (refFromQuery) {
      setBookingReference(refFromQuery);
      setModalOpen(true);
    }
  }, [refFromQuery]);

  const approvedReviews = reviews.filter((r) => r.status === 'approved');
  const filtered = approvedReviews.filter((r) => {
    if (filter === '5star') return r.rating === 5;
    if (filter === 'replied') return Boolean(r.adminReply);
    return true;
  });

  const totalCount = approvedReviews.length;
  const averageRating =
    totalCount > 0
      ? (approvedReviews.reduce((sum, r) => sum + r.rating, 0) / totalCount).toFixed(1)
      : '5.0';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewerName.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (reviewText.trim().length < 10) {
      setError('Please write at least 10 characters about your trip.');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      await publicApi.submitReview({
        reviewerName: reviewerName.trim(),
        reviewerCountry: reviewerCountry.trim() || undefined,
        rating,
        reviewText: reviewText.trim(),
        bookingReference: bookingReference.trim() || undefined,
      });

      setSubmittedSuccess(true);
      setModalOpen(false);
      setReviewerName('');
      setReviewerCountry('');
      setRating(5);
      setReviewText('');
      showToast(
        'Thank You for Your Review!',
        'Your review has been submitted and will appear once approved.',
        'success'
      );
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : 'Unable to submit review right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10 space-y-10">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Guest Reviews' }]} />

      {/* Header & Rating Summary */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
        <div className="lg:col-span-7 space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">
            Verified Traveler Feedback
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-tertiary">
            Guest Reviews &amp; Trip Stories
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-2xl">
            Read real experiences from guests who toured Sri Lanka directly with Ceylonix Drive — and share your own trip story.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setSubmittedSuccess(false);
                setModalOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-primary-container px-5 py-3 text-sm font-bold text-white shadow-cta-blue hover:bg-tertiary transition-colors"
            >
              <MessageSquarePlus className="h-4 w-4" />
              <span>Write a Review</span>
            </button>

            {siteContent.googleReviewsUrl && (
              <a
                href={siteContent.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-outline-variant bg-white px-4 py-3 text-xs font-bold text-tertiary hover:bg-surface-container-low"
              >
                <span>Google Reviews</span>
                <ExternalLink className="h-3.5 w-3.5 text-primary" />
              </a>
            )}

            {siteContent.tripAdvisorUrl && (
              <a
                href={siteContent.tripAdvisorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-outline-variant bg-white px-4 py-3 text-xs font-bold text-tertiary hover:bg-surface-container-low"
              >
                <span>TripAdvisor</span>
                <ExternalLink className="h-3.5 w-3.5 text-secondary" />
              </a>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-white p-6 card-surface space-y-4">
          <div className="flex items-center justify-between border-b border-soft-grey pb-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-outline">
                Overall Guest Rating
              </span>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-serif text-4xl font-semibold text-primary tabular-nums">
                  {averageRating}
                </span>
                <span className="text-sm font-semibold text-on-surface-variant">/ 5.0</span>
              </div>
              <p className="text-xs text-outline mt-0.5">
                Based on {totalCount} published guest {totalCount === 1 ? 'review' : 'reviews'}
              </p>
            </div>

            <div className="flex items-center gap-0.5 text-champagne">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} className="h-5 w-5 fill-champagne" />
              ))}
            </div>
          </div>

          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = approvedReviews.filter((r) => r.rating === star).length;
              const pct = totalCount > 0 ? Math.round((count / totalCount) * 100) : 0;
              return (
                <div key={star} className="flex items-center gap-3 text-xs">
                  <span className="w-10 font-bold text-tertiary tabular-nums">{star} ★</span>
                  <div className="flex-1 h-2 rounded-full bg-surface-container-low overflow-hidden">
                    <div
                      className="h-full rounded-full bg-champagne"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-8 text-right text-outline tabular-nums">{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {submittedSuccess && (
        <div className="rounded-2xl bg-[#EBF7EE] border border-[#1E7E34]/25 p-5 flex items-start gap-3 text-sm text-[#1E7E34]">
          <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Thank you for sharing your experience!</p>
            <p className="text-xs mt-0.5">
              Your review has been received and will appear publicly here once approved by the owner.
            </p>
          </div>
        </div>
      )}

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'all', label: `All Reviews (${approvedReviews.length})` },
          { id: '5star', label: '5-Star Journeys' },
          { id: 'replied', label: 'With Owner Reply' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id as typeof filter)}
            className={cn(
              'rounded-full px-4 py-2 text-xs font-bold transition-colors',
              filter === tab.id
                ? 'bg-primary text-white'
                : 'bg-white border border-outline-variant/60 text-on-surface-variant hover:text-tertiary'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Reviews Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white p-12 text-center card-surface space-y-3">
          <MessageSquareQuote className="h-8 w-8 text-outline mx-auto" />
          <p className="font-serif text-xl font-semibold text-tertiary">No matching reviews yet</p>
          <p className="text-sm text-on-surface-variant">
            Be the first traveler to share your Sri Lanka experience!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((rev) => (
            <article
              key={rev.id}
              className="rounded-2xl bg-white p-6 card-surface flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-champagne">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-champagne" />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-outline tabular-nums">
                    {rev.date}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-on-surface-variant italic">
                  &ldquo;{rev.comment}&rdquo;
                </p>

                {rev.adminReply && (
                  <div className="rounded-xl bg-soft-grey p-3 text-xs text-tertiary border-l-4 border-l-secondary">
                    <span className="block font-bold text-primary mb-0.5">
                      Reply from {siteContent.driverName || 'Ceylonix Drive Owner'}:
                    </span>
                    {rev.adminReply}
                  </div>
                )}
              </div>

              <div className="border-t border-soft-grey pt-4">
                <p className="text-sm font-bold text-tertiary">{rev.customerName}</p>
                <p className="text-xs text-outline">
                  {rev.country} · {rev.tourTitle}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Write a Review Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Share Your Sri Lanka Journey"
        subtitle="Your feedback helps future guests travel with confidence"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">
              Your Rating *
            </label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setRating(num)}
                  aria-label={`Rate ${num} stars`}
                  className="p-1 transition-transform hover:scale-110"
                >
                  <Star
                    className={cn(
                      'h-7 w-7',
                      num <= rating ? 'fill-champagne text-champagne' : 'text-outline-variant'
                    )}
                  />
                </button>
              ))}
              <span className="ml-2 text-xs font-bold text-tertiary">{rating} / 5</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormField label="Your Name" required>
              <input
                type="text"
                value={reviewerName}
                onChange={(e) => setReviewerName(e.target.value)}
                placeholder="Alexandra Wright"
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="Country">
              <input
                type="text"
                value={reviewerCountry}
                onChange={(e) => setReviewerCountry(e.target.value)}
                placeholder="United Kingdom"
                className={inputBaseClasses}
              />
            </FormField>
          </div>

          <FormField label="Booking Reference (Optional)">
            <input
              type="text"
              value={bookingReference}
              onChange={(e) => setBookingReference(e.target.value)}
              placeholder="e.g. CD-2026-418840"
              className={inputBaseClasses}
            />
          </FormField>

          <FormField label="Your Review" required>
            <textarea
              rows={4}
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder="Share how your transfers, vehicle comfort, and Sri Lanka tour experience went..."
              className={inputBaseClasses}
            />
          </FormField>

          {error && (
            <div className="rounded-lg bg-error-container px-3.5 py-2.5 text-xs font-semibold text-on-error-container">
              {error}
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-lg border border-outline-variant px-4 py-2 text-xs font-bold text-tertiary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-primary px-5 py-2 text-xs font-bold text-white hover:bg-tertiary disabled:opacity-60"
            >
              {submitting ? 'Submitting...' : 'Submit Review'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default function ReviewsPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm text-outline">Loading reviews...</div>}>
      <ReviewsPageContent />
    </Suspense>
  );
}
