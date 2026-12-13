'use client';

import React, { useState } from 'react';
import { Upload, Plus, Trash2, Star } from 'lucide-react';
import { SafeImage } from '@/components/ui/SafeImage';
import { inputBaseClasses } from '@/components/ui/FormField';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useToast } from '@/context/ToastContext';
import { ApiError, type BackendMediaCategory } from '@/services/apiClient';

interface ImageUploaderProps {
  coverImage: string;
  gallery: string[];
  onCoverChange: (url: string) => void;
  onGalleryChange: (urls: string[]) => void;
  category?: BackendMediaCategory;
}

export function ImageUploader({
  coverImage,
  gallery,
  onCoverChange,
  onGalleryChange,
  category = 'HOMEPAGE',
}: ImageUploaderProps) {
  const { uploadMedia } = useAdminStore();
  const { showToast } = useToast();
  const [urlInput, setUrlInput] = useState('');
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    try {
      const uploadedUrls: string[] = [];
      for (const file of Array.from(files)) {
        const asset = await uploadMedia(file, category);
        uploadedUrls.push(asset.url);
      }

      if (!coverImage && uploadedUrls[0]) {
        onCoverChange(uploadedUrls[0]);
      }
      onGalleryChange([...gallery, ...uploadedUrls]);
      showToast('Uploaded to R2', `${uploadedUrls.length} photo(s) uploaded.`, 'success');
    } catch (err) {
      showToast(
        'Upload Failed',
        err instanceof ApiError ? err.message : 'Unable to upload image to Cloudflare R2.',
        'error'
      );
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleAddUrl = () => {
    if (!urlInput.trim()) return;
    const trimmed = urlInput.trim();
    if (!coverImage) onCoverChange(trimmed);
    onGalleryChange([...gallery, trimmed]);
    setUrlInput('');
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <div className="md:col-span-5">
          <span className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
            Primary Cover Preview
          </span>
          <div className="aspect-[16/10] overflow-hidden rounded-xl border border-outline-variant/60 bg-surface">
            <SafeImage
              src={coverImage}
              alt="Cover preview"
              fallbackTitle="No Cover Selected"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="md:col-span-7 space-y-3">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-outline-variant bg-surface px-4 py-6 text-center hover:border-primary-container hover:bg-primary-fixed/15 transition-colors">
            <Upload className="h-6 w-6 text-primary mb-2" />
            <span className="text-xs font-bold text-tertiary">
              {uploading ? 'Uploading to Cloudflare R2...' : 'Click to upload cover or gallery photos'}
            </span>
            <span className="mt-1 text-[11px] text-outline">
              JPEG, PNG, WebP, AVIF (max 10 MB • stored in Cloudflare R2)
            </span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              multiple
              disabled={uploading}
              onChange={(e) => void handleFileUpload(e)}
              className="hidden"
            />
          </label>

          <div className="flex gap-2">
            <input
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="Or paste an image URL..."
              className={inputBaseClasses}
            />
            <button
              type="button"
              onClick={handleAddUrl}
              className="inline-flex items-center gap-1 rounded-lg bg-primary px-4 py-2 text-xs font-bold text-white hover:bg-tertiary shrink-0"
            >
              <Plus className="h-4 w-4" />
              <span>Add</span>
            </button>
          </div>
        </div>
      </div>

      {gallery.length > 0 && (
        <div>
          <span className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">
            Photo Gallery ({gallery.length})
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
            {gallery.map((img, idx) => {
              const isCover = img === coverImage;
              return (
                <div
                  key={`${img}-${idx}`}
                  className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-outline-variant/60 bg-surface"
                >
                  <SafeImage
                    src={img}
                    alt={`Gallery ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-tertiary/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onCoverChange(img)}
                      title="Set as Cover"
                      className="rounded-lg bg-white p-1.5 text-secondary hover:bg-secondary-fixed"
                    >
                      <Star className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onGalleryChange(gallery.filter((_, i) => i !== idx))
                      }
                      title="Remove Photo"
                      className="rounded-lg bg-white p-1.5 text-error hover:bg-error-container"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  {isCover && (
                    <span className="absolute top-1.5 left-1.5 rounded bg-secondary px-1.5 py-0.5 text-[9px] font-bold uppercase text-white">
                      Cover
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
