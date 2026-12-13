'use client';

import React, { useState } from 'react';
import { Upload, Copy, Trash2 } from 'lucide-react';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useToast } from '@/context/ToastContext';
import { SafeImage } from '@/components/ui/SafeImage';
import { SearchFilter } from '@/components/admin/SearchFilter';
import { ConfirmationDialog } from '@/components/ui/ConfirmationDialog';
import { ApiError, type BackendMediaCategory } from '@/services/apiClient';

export default function AdminMediaPage() {
  const { media, uploadMedia, deleteMediaAsset } = useAdminStore();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [folder, setFolder] = useState('all');
  const [uploadCategory, setUploadCategory] = useState<BackendMediaCategory>('HOMEPAGE');
  const [uploading, setUploading] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = media.filter((m) => {
    const matchesFolder = folder === 'all' || m.folder === folder;
    const matchesQ =
      !search.trim() ||
      m.title.toLowerCase().includes(search.toLowerCase()) ||
      m.alt.toLowerCase().includes(search.toLowerCase());
    return matchesFolder && matchesQ;
  });

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    try {
      let count = 0;
      for (const file of Array.from(files)) {
        await uploadMedia(file, uploadCategory);
        count += 1;
      }
      showToast('Uploaded to Cloudflare R2', `${count} photo(s) saved permanently.`, 'success');
    } catch (err) {
      showToast(
        'Upload Failed',
        err instanceof ApiError ? err.message : 'Cloudflare R2 upload failed.',
        'error'
      );
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-tertiary">Media Library</h1>
          <p className="text-sm text-on-surface-variant">
            Upload and manage photos stored in Cloudflare R2 for your homepage, tours, vehicle, and destinations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Upload category"
            value={uploadCategory}
            onChange={(e) => setUploadCategory(e.target.value as BackendMediaCategory)}
            className="rounded-lg border border-outline-variant bg-white px-3 py-2.5 text-xs font-semibold text-tertiary"
          >
            <option value="HOMEPAGE">Homepage &amp; Driver</option>
            <option value="TOURS">Day Tours</option>
            <option value="PACKAGES">Tour Packages</option>
            <option value="TRANSFERS">Transfers</option>
            <option value="VEHICLES">My Vehicle</option>
            <option value="DESTINATIONS">Destinations</option>
            <option value="LOGOS">Logos</option>
          </select>

          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-white hover:bg-tertiary shadow-cta-blue">
            <Upload className="h-4 w-4" />
            <span>{uploading ? 'Uploading...' : 'Upload to R2'}</span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              multiple
              disabled={uploading}
              onChange={(e) => void handleUpload(e)}
              className="hidden"
            />
          </label>
        </div>
      </div>

      <SearchFilter
        search={search}
        onSearchChange={setSearch}
        placeholder="Search photo title or description..."
        filters={[
          {
            label: 'Folder',
            value: folder,
            onChange: setFolder,
            options: [
              { label: 'All Folders', value: 'all' },
              { label: 'Destinations', value: 'Destinations' },
              { label: 'Fleet', value: 'Fleet' },
              { label: 'Day Tours', value: 'Day Tours' },
              { label: 'Packages', value: 'Packages' },
              { label: 'Operations', value: 'Operations' },
            ],
          },
        ]}
        onReset={() => {
          setSearch('');
          setFolder('all');
        }}
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((item) => (
          <div key={item.id} className="overflow-hidden rounded-2xl bg-white card-surface flex flex-col">
            <div className="relative aspect-[16/10] overflow-hidden bg-surface">
              <SafeImage src={item.url} alt={item.alt} className="h-full w-full object-cover" />
              <span className="absolute top-2.5 left-2.5 rounded-full bg-tertiary/85 px-2.5 py-0.5 text-[10px] font-bold text-champagne">
                {item.folder}
              </span>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <h2 className="text-sm font-bold text-tertiary truncate">{item.title}</h2>
                <p className="text-[11px] text-outline">
                  {item.dimensions} · {item.sizeLabel}
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-soft-grey">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(item.url);
                    showToast('URL Copied', item.title, 'info');
                  }}
                  className="inline-flex items-center gap-1 rounded-lg bg-soft-grey px-2.5 py-1.5 text-xs font-bold text-tertiary hover:bg-primary-fixed/40"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy URL</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteId(item.id)}
                  className="rounded-lg p-1.5 text-error hover:bg-error-container/40"
                  title="Delete Asset"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ConfirmationDialog
        open={Boolean(deleteId)}
        onClose={() => setDeleteId(null)}
        onConfirm={async () => {
          if (deleteId) {
            try {
              await deleteMediaAsset(deleteId);
              showToast('Asset Deleted', 'Removed from media library.', 'info');
            } catch (err) {
              showToast(
                'Delete Failed',
                err instanceof ApiError ? err.message : 'Unable to delete asset.',
                'error'
              );
            }
          }
        }}
        title="Delete Media Asset?"
        message="This removes the photo from the media library and Cloudflare R2."
        confirmLabel="Delete"
        destructive
      />
    </div>
  );
}
