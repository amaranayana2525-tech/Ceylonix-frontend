'use client';

import React, { useState } from 'react';
import { Star, CheckCircle2, Flag, Sparkles, MessageSquare, Trash2 } from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useToast } from '@/context/ToastContext';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Modal } from '@/components/ui/Modal';
import { inputBaseClasses } from '@/components/ui/FormField';
import { ApiError } from '@/services/apiClient';
import { cn } from '@/lib/utils';

export default function AdminReviewsPage() {
  const { reviews, updateReviewStatus, toggleReviewFeatured, replyToReview, deleteReview } =
    useAdminStore();
  const { showToast } = useToast();

  const [statusFilter, setStatusFilter] = useState('all');
  const [replyTargetId, setReplyTargetId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  const filtered = reviews.filter(
    (r) => statusFilter === 'all' || r.status === statusFilter
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-tertiary">
          Guest Reviews &amp; Moderation
        </h1>
        <p className="text-sm text-on-surface-variant">
          Approve guest testimonials for your public /reviews page, feature favorites on the homepage, and write owner replies.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {['all', 'approved', 'pending', 'flagged'].map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={cn(
              'rounded-full px-4 py-2 text-xs font-bold capitalize',
              statusFilter === st
                ? 'bg-primary text-white'
                : 'bg-white border border-outline-variant/60 text-on-surface-variant'
            )}
          >
            {st === 'all' ? `All Reviews (${reviews.length})` : st}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((rev) => (
          <div key={rev.id} className="rounded-2xl bg-white p-6 card-surface space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-0.5 text-champagne">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-champagne" />
                    ))}
                  </div>
                  <StatusBadge status={rev.status} />
                  {rev.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-secondary-fixed px-2.5 py-0.5 text-[10px] font-bold text-on-secondary-fixed">
                      <Sparkles className="h-3 w-3" />
                      Featured on Homepage
                    </span>
                  )}
                </div>
                <h2 className="mt-2 font-serif text-lg font-semibold text-tertiary">
                  {rev.customerName}{' '}
                  <span className="text-xs font-sans text-outline">({rev.country})</span>
                </h2>
                <p className="text-xs font-semibold text-primary">
                  {rev.tourTitle} · {rev.date}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await updateReviewStatus(rev.id, 'approved');
                      showToast('Review Approved', rev.customerName, 'success');
                    } catch (err) {
                      showToast(
                        'Action Failed',
                        err instanceof ApiError ? err.message : 'Unable to approve review.',
                        'error'
                      );
                    }
                  }}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#EBF7EE] px-3 py-1.5 text-xs font-bold text-[#1E7E34]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Approve</span>
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await toggleReviewFeatured(rev.id);
                      showToast('Homepage Feature Toggled', rev.customerName, 'info');
                    } catch (err) {
                      showToast(
                        'Action Failed',
                        err instanceof ApiError ? err.message : 'Unable to toggle featured.',
                        'error'
                      );
                    }
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-outline-variant px-3 py-1.5 text-xs font-bold text-tertiary"
                >
                  <Sparkles className="h-3.5 w-3.5 text-secondary" />
                  <span>{rev.featured ? 'Unfeature' : 'Feature'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setReplyTargetId(rev.id);
                    setReplyText(rev.adminReply || '');
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-outline-variant px-3 py-1.5 text-xs font-bold text-primary"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>Reply</span>
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await updateReviewStatus(rev.id, 'flagged');
                      showToast('Review Flagged', rev.customerName, 'warning');
                    } catch (err) {
                      showToast(
                        'Action Failed',
                        err instanceof ApiError ? err.message : 'Unable to flag review.',
                        'error'
                      );
                    }
                  }}
                  className="rounded-lg border border-outline-variant p-1.5 text-error"
                  title="Flag"
                >
                  <Flag className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await deleteReview(rev.id);
                      showToast('Review Deleted', rev.customerName, 'info');
                    } catch (err) {
                      showToast(
                        'Action Failed',
                        err instanceof ApiError ? err.message : 'Unable to delete review.',
                        'error'
                      );
                    }
                  }}
                  className="rounded-lg border border-outline-variant p-1.5 text-error hover:bg-error-container/30"
                  title="Delete Review"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <p className="text-sm text-on-surface-variant leading-relaxed">
              &ldquo;{rev.comment}&rdquo;
            </p>

            {rev.adminReply && (
              <div className="rounded-xl bg-soft-grey p-3.5 text-xs text-tertiary border-l-4 border-l-primary">
                <strong>Owner Reply:</strong> {rev.adminReply}
              </div>
            )}
          </div>
        ))}
      </div>

      <Modal
        open={Boolean(replyTargetId)}
        onClose={() => setReplyTargetId(null)}
        title="Owner Response"
      >
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (replyTargetId && replyText.trim()) {
              try {
                await replyToReview(replyTargetId, replyText.trim());
                showToast('Reply Posted', 'Response published to guest review.', 'success');
                setReplyTargetId(null);
              } catch (err) {
                showToast(
                  'Action Failed',
                  err instanceof ApiError ? err.message : 'Unable to publish reply.',
                  'error'
                );
              }
            }
          }}
          className="space-y-4"
        >
          <textarea
            rows={4}
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Write a warm, personalized thank-you response..."
            className={inputBaseClasses}
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setReplyTargetId(null)}
              className="rounded-lg border border-outline-variant px-4 py-2 text-xs font-bold text-tertiary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-primary px-5 py-2 text-xs font-bold text-white"
            >
              Publish Reply
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
