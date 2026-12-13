'use client';

import React, { useEffect, useState } from 'react';
import { Save, Upload, Plus, Trash2 } from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useToast } from '@/context/ToastContext';
import { FormField, inputBaseClasses } from '@/components/ui/FormField';
import { SafeImage } from '@/components/ui/SafeImage';
import { ApiError } from '@/services/apiClient';
import { cn } from '@/lib/utils';

export default function AdminWebsiteContentPage() {
  const { siteContent, updateSiteContent, faqs, createFaq, deleteFaq, uploadMedia } =
    useAdminStore();
  const { showToast } = useToast();

  const [tab, setTab] = useState<'hero' | 'about' | 'contact' | 'faqs' | 'seo'>('hero');
  const [form, setForm] = useState(siteContent);
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  const [faqCategory, setFaqCategory] = useState('General');
  const [faqQuestion, setFaqQuestion] = useState('');
  const [faqAnswer, setFaqAnswer] = useState('');
  const [addingFaq, setAddingFaq] = useState(false);

  useEffect(() => {
    setForm(siteContent);
  }, [siteContent]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateSiteContent(form);
      showToast(
        'Website Content Saved',
        'Changes are live and saved in Neon PostgreSQL.',
        'success'
      );
    } catch (err) {
      showToast(
        'Failed to Save Content',
        err instanceof ApiError ? err.message : 'Unable to save website content.',
        'error'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (
    field: 'heroImageUrl' | 'driverPhotoUrl' | 'aboutImageUrl',
    file?: File
  ) => {
    if (!file) return;
    setUploadingField(field);
    try {
      const asset = await uploadMedia(file, 'HOMEPAGE', field);
      setForm((prev) => ({ ...prev, [field]: asset.url }));
      showToast('Photo Uploaded', 'Uploaded to Cloudflare R2. Click Save All Changes to publish.', 'success');
    } catch (err) {
      showToast(
        'Upload Failed',
        err instanceof ApiError ? err.message : 'Could not upload image.',
        'error'
      );
    } finally {
      setUploadingField(null);
    }
  };

  const handleAddFaq = async () => {
    if (faqQuestion.trim().length < 5 || faqAnswer.trim().length < 5) {
      showToast('Validation', 'Question and answer must each be at least 5 characters.', 'warning');
      return;
    }
    setAddingFaq(true);
    try {
      await createFaq({
        category: faqCategory.trim() || 'General',
        question: faqQuestion.trim(),
        answer: faqAnswer.trim(),
      });
      setFaqQuestion('');
      setFaqAnswer('');
      showToast('FAQ Added', 'Published to FAQ page.', 'success');
    } catch (err) {
      showToast(
        'Failed to Add FAQ',
        err instanceof ApiError ? err.message : 'Could not create FAQ.',
        'error'
      );
    } finally {
      setAddingFaq(false);
    }
  };

  const handleDeleteFaq = async (id?: string) => {
    if (!id) return;
    try {
      await deleteFaq(id);
      showToast('FAQ Removed', 'Deleted from FAQ list.', 'info');
    } catch (err) {
      showToast(
        'Failed to Delete FAQ',
        err instanceof ApiError ? err.message : 'Could not delete FAQ.',
        'error'
      );
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-tertiary">
            Website Editor (Full CMS)
          </h1>
          <p className="text-sm text-on-surface-variant">
            Edit homepage banners, your driver profile &amp; photos, contact links, footer, FAQs, and SEO — saved live to your database.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-5 py-2.5 text-xs font-bold text-white hover:bg-tertiary shadow-cta-blue disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          <span>{saving ? 'Saving...' : 'Save All Changes'}</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'hero', label: 'Hero & Banner' },
          { id: 'about', label: 'Driver & About' },
          { id: 'contact', label: 'Contact, Footer & Reviews' },
          { id: 'faqs', label: `FAQs (${faqs.length})` },
          { id: 'seo', label: 'SEO Defaults' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id as typeof tab)}
            className={cn(
              'rounded-full px-4 py-2 text-xs font-bold',
              tab === t.id
                ? 'bg-primary text-white'
                : 'bg-white border border-outline-variant/60 text-on-surface-variant'
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl bg-white p-6 card-surface space-y-5">
        {tab === 'hero' && (
          <>
            <FormField label="Hero Trust Pill Text">
              <input
                type="text"
                value={form.heroEyebrow}
                onChange={(e) => setForm({ ...form, heroEyebrow: e.target.value })}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="Hero Main Headline">
              <input
                type="text"
                value={form.heroTitle}
                onChange={(e) => setForm({ ...form, heroTitle: e.target.value })}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="Hero Subheadline">
              <input
                type="text"
                value={form.heroSubtitle}
                onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="Hero Supporting Description">
              <textarea
                rows={3}
                value={form.heroDescription}
                onChange={(e) => setForm({ ...form, heroDescription: e.target.value })}
                className={inputBaseClasses}
              />
            </FormField>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-12 items-center pt-2 border-t border-soft-grey">
              <div className="md:col-span-4">
                <span className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                  Hero Banner Preview
                </span>
                <div className="aspect-[16/9] overflow-hidden rounded-xl border border-outline-variant/60 bg-surface">
                  <SafeImage
                    src={form.heroImageUrl || '/images/hero-sigiriya-dawn.jpg'}
                    alt="Hero banner"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="md:col-span-8 space-y-3">
                <FormField label="Hero Background Image URL">
                  <input
                    type="text"
                    value={form.heroImageUrl || ''}
                    onChange={(e) => setForm({ ...form, heroImageUrl: e.target.value })}
                    className={inputBaseClasses}
                  />
                </FormField>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-outline-variant bg-surface px-4 py-2 text-xs font-bold text-tertiary hover:bg-primary-fixed/20">
                  <Upload className="h-4 w-4 text-primary" />
                  <span>
                    {uploadingField === 'heroImageUrl'
                      ? 'Uploading to Cloudflare R2...'
                      : 'Upload New Hero Photo'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => void handleImageUpload('heroImageUrl', e.target.files?.[0])}
                  />
                </label>
              </div>
            </div>
          </>
        )}

        {tab === 'about' && (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Your Name (Driver / Owner)">
                <input
                  type="text"
                  value={form.driverName || ''}
                  onChange={(e) => setForm({ ...form, driverName: e.target.value })}
                  className={inputBaseClasses}
                />
              </FormField>
              <FormField label="Role / Title Badge">
                <input
                  type="text"
                  value={form.driverTitle || ''}
                  onChange={(e) => setForm({ ...form, driverTitle: e.target.value })}
                  className={inputBaseClasses}
                />
              </FormField>
            </div>
            <FormField label="About Section Headline">
              <input
                type="text"
                value={form.aboutHeadline}
                onChange={(e) => setForm({ ...form, aboutHeadline: e.target.value })}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="Your Story & Guiding Style">
              <textarea
                rows={5}
                value={form.aboutStory}
                onChange={(e) => setForm({ ...form, aboutStory: e.target.value })}
                className={inputBaseClasses}
              />
            </FormField>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 pt-2 border-t border-soft-grey">
              <div className="space-y-3">
                <span className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                  Driver Portrait Photo
                </span>
                <div className="aspect-[16/10] overflow-hidden rounded-xl border border-outline-variant/60 bg-surface">
                  <SafeImage
                    src={form.driverPhotoUrl || '/images/about-chauffeur-coastal.jpg'}
                    alt="Driver portrait"
                    className="h-full w-full object-cover"
                  />
                </div>
                <input
                  type="text"
                  value={form.driverPhotoUrl || ''}
                  onChange={(e) => setForm({ ...form, driverPhotoUrl: e.target.value })}
                  placeholder="Driver photo URL"
                  className={inputBaseClasses}
                />
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-outline-variant bg-surface px-4 py-2 text-xs font-bold text-tertiary hover:bg-primary-fixed/20">
                  <Upload className="h-4 w-4 text-primary" />
                  <span>
                    {uploadingField === 'driverPhotoUrl'
                      ? 'Uploading...'
                      : 'Upload Driver Photo'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => void handleImageUpload('driverPhotoUrl', e.target.files?.[0])}
                  />
                </label>
              </div>

              <div className="space-y-3">
                <span className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                  About Page Vehicle / Scenic Photo
                </span>
                <div className="aspect-[16/10] overflow-hidden rounded-xl border border-outline-variant/60 bg-surface">
                  <SafeImage
                    src={form.aboutImageUrl || '/images/about-luxury-suv-tea-hills.jpg'}
                    alt="About page vehicle"
                    className="h-full w-full object-cover"
                  />
                </div>
                <input
                  type="text"
                  value={form.aboutImageUrl || ''}
                  onChange={(e) => setForm({ ...form, aboutImageUrl: e.target.value })}
                  placeholder="About image URL"
                  className={inputBaseClasses}
                />
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-outline-variant bg-surface px-4 py-2 text-xs font-bold text-tertiary hover:bg-primary-fixed/20">
                  <Upload className="h-4 w-4 text-primary" />
                  <span>
                    {uploadingField === 'aboutImageUrl'
                      ? 'Uploading...'
                      : 'Upload About Photo'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => void handleImageUpload('aboutImageUrl', e.target.files?.[0])}
                  />
                </label>
              </div>
            </div>
          </>
        )}

        {tab === 'contact' && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label="Direct Phone Number">
              <input
                type="text"
                value={form.conciergePhone}
                onChange={(e) => setForm({ ...form, conciergePhone: e.target.value })}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="WhatsApp Number (with country code)">
              <input
                type="text"
                value={form.whatsappNumber}
                onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="Public Contact Email">
              <input
                type="email"
                value={form.conciergeEmail}
                onChange={(e) => setForm({ ...form, conciergeEmail: e.target.value })}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="Base City / Address">
              <input
                type="text"
                value={form.colomboAddress}
                onChange={(e) => setForm({ ...form, colomboAddress: e.target.value })}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="Airport Pickup Info" className="sm:col-span-2">
              <input
                type="text"
                value={form.airportCounter}
                onChange={(e) => setForm({ ...form, airportCounter: e.target.value })}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="Footer Brand Bio" className="sm:col-span-2">
              <textarea
                rows={2}
                value={form.footerBio || ''}
                onChange={(e) => setForm({ ...form, footerBio: e.target.value })}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="Footer Copyright Text" className="sm:col-span-2">
              <input
                type="text"
                value={form.copyrightText || ''}
                onChange={(e) => setForm({ ...form, copyrightText: e.target.value })}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="Google Reviews Link (Optional)">
              <input
                type="url"
                value={form.googleReviewsUrl || ''}
                onChange={(e) => setForm({ ...form, googleReviewsUrl: e.target.value })}
                placeholder="https://g.page/r/..."
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="TripAdvisor Link (Optional)">
              <input
                type="url"
                value={form.tripAdvisorUrl || ''}
                onChange={(e) => setForm({ ...form, tripAdvisorUrl: e.target.value })}
                placeholder="https://www.tripadvisor.com/..."
                className={inputBaseClasses}
              />
            </FormField>
          </div>
        )}

        {tab === 'faqs' && (
          <div className="space-y-6">
            <div className="rounded-xl bg-soft-grey p-4 space-y-3">
              <h2 className="text-sm font-bold text-tertiary">Add New FAQ</h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <FormField label="Category">
                  <input
                    type="text"
                    value={faqCategory}
                    onChange={(e) => setFaqCategory(e.target.value)}
                    placeholder="Airport Transfers"
                    className={inputBaseClasses}
                  />
                </FormField>
                <FormField label="Question" className="sm:col-span-2">
                  <input
                    type="text"
                    value={faqQuestion}
                    onChange={(e) => setFaqQuestion(e.target.value)}
                    placeholder="Do you track delayed flights at BIA?"
                    className={inputBaseClasses}
                  />
                </FormField>
              </div>
              <FormField label="Answer">
                <textarea
                  rows={2}
                  value={faqAnswer}
                  onChange={(e) => setFaqAnswer(e.target.value)}
                  placeholder="Yes, every pickup includes real-time flight tracking..."
                  className={inputBaseClasses}
                />
              </FormField>
              <button
                type="button"
                disabled={addingFaq}
                onClick={() => void handleAddFaq()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-secondary px-4 py-2 text-xs font-bold text-white hover:bg-secondary-dark disabled:opacity-60"
              >
                <Plus className="h-4 w-4" />
                <span>{addingFaq ? 'Adding...' : 'Add FAQ to Database'}</span>
              </button>
            </div>

            <div className="space-y-3">
              {faqs.map((item, idx) => (
                <div
                  key={item.id || `${item.question}-${idx}`}
                  className="rounded-xl border border-outline-variant/50 p-4 flex items-start justify-between gap-4"
                >
                  <div>
                    <span className="inline-block rounded bg-surface-container px-2 py-0.5 text-[10px] font-bold uppercase text-primary mb-1">
                      {item.category || 'General'}
                    </span>
                    <p className="text-sm font-bold text-tertiary">{item.question}</p>
                    <p className="text-xs text-on-surface-variant mt-1">{item.answer}</p>
                  </div>
                  {item.id && (
                    <button
                      type="button"
                      onClick={() => void handleDeleteFaq(item.id)}
                      className="rounded-lg p-1.5 text-error hover:bg-error-container/40 shrink-0"
                      title="Delete FAQ"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'seo' && (
          <>
            <FormField label="Global SEO Title Suffix">
              <input
                type="text"
                value={form.seoTitleSuffix}
                onChange={(e) => setForm({ ...form, seoTitleSuffix: e.target.value })}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField label="Meta Description">
              <textarea
                rows={3}
                value={form.seoDescription}
                onChange={(e) => setForm({ ...form, seoDescription: e.target.value })}
                className={inputBaseClasses}
              />
            </FormField>
          </>
        )}
      </div>
    </form>
  );
}
