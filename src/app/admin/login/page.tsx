'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ExternalLink,
  AlertCircle,
} from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { useAdminStore } from '@/context/AdminStoreContext';
import { useToast } from '@/context/ToastContext';
import { IMAGES } from '@/data/images';
import { inputBaseClasses } from '@/components/ui/FormField';
import { ApiError, formatAdminRoleLabel } from '@/services/apiClient';

export default function AdminLoginPage() {
  const router = useRouter();
  const { adminUser, authLoading, loginAdmin } = useAdminStore();
  const { showToast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [keepSession, setKeepSession] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authLoading && adminUser) {
      router.replace('/admin/dashboard');
    }
  }, [authLoading, adminUser, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError('Corporate email and password are required.');
      return;
    }

    setError('');
    setLoading(true);
    try {
      const user = await loginAdmin(email.trim(), password);
      showToast(
        'Signed In to Command Center',
        `Welcome ${user.name} (${formatAdminRoleLabel(user.role)}).`,
        'success'
      );
      router.replace('/admin/dashboard');
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.message
          : 'Authentication failed. Verify your email, password, and API server.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Top Telemetry Bar */}
      <div className="bg-tertiary text-white px-4 sm:px-8 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <span className="rounded bg-primary-container px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
            Internal Portal
          </span>
          <span className="text-primary-fixed">
            Ceylonix Drive Owner &amp; Tour Management Portal
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline text-champagne font-semibold">
            ● Live API Security Active
          </span>
          <Link
            href="/"
            className="inline-flex items-center gap-1 font-bold text-champagne hover:underline"
          >
            <span>Public Site</span>
            <ExternalLink className="h-3 w-3" />
          </Link>
        </div>
      </div>

      {/* Split Screen */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12">
        {/* Left Atmospheric Highlands Brand Panel */}
        <div className="relative lg:col-span-7 bg-tertiary text-white p-8 sm:p-12 lg:p-16 flex flex-col justify-between overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${IMAGES.heroHighlandsLocal}')` }}
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/60 via-slate-950/40 to-tertiary/45" />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <BrandLogo href="/" variant="dark" subtitle="Luxury Tours & Transfers" size="lg" />
              <span className="rounded bg-secondary px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                Owner
              </span>
            </div>
            <span className="rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-champagne">
              Single Owner Portal
            </span>
          </div>

          <div className="relative z-10 my-10 space-y-6 max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-champagne/30 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-champagne">
              Full Website &amp; Booking Control
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight">
              Manage Your Tours,{' '}
              <span className="italic font-normal text-secondary-container">Your Way.</span>
            </h1>
            <p className="text-sm sm:text-base text-primary-fixed leading-relaxed">
              Manage every inquiry, custom tour request, transfer route, tour price, vehicle detail, guest review, and website photo from one clean owner console.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="rounded-xl bg-white/10 backdrop-blur-md border border-white/15 p-4">
                <span className="text-[10px] font-bold uppercase text-champagne">
                  Website CMS
                </span>
                <p className="mt-1 text-base font-bold">Live Editing</p>
                <p className="text-[11px] text-primary-fixed">Edit Any Text &amp; Photo</p>
              </div>
              <div className="rounded-xl bg-white/10 backdrop-blur-md border border-white/15 p-4">
                <span className="text-[10px] font-bold uppercase text-champagne">
                  Direct Bookings
                </span>
                <p className="mt-1 text-base font-bold">Email Alerts</p>
                <p className="text-[11px] text-primary-fixed">Instant Guest Replies</p>
              </div>
              <div className="rounded-xl bg-white/10 backdrop-blur-md border border-white/15 p-4">
                <span className="text-[10px] font-bold uppercase text-champagne">
                  Owner-Driver
                </span>
                <p className="mt-1 text-base font-bold">SLTDA Licensed</p>
                <p className="text-[11px] text-primary-fixed">Direct Guest Care</p>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 text-xs text-primary-fixed border-t border-white/10 pt-4">
            <span>Ceylonix Drive – Sri Lanka Tours</span>
            <span>Owner Management Console</span>
          </div>
        </div>

        {/* Right Staff Sign-In Form */}
        <div className="lg:col-span-5 flex flex-col justify-center p-8 sm:p-12 lg:p-14 bg-white">
          <div className="mx-auto w-full max-w-md space-y-6">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                <ShieldCheck className="h-4 w-4 text-secondary" />
                Administrative Gateway
              </span>
              <span className="rounded-full bg-[#EBF7EE] px-2.5 py-0.5 text-[11px] font-bold text-[#1E7E34]">
                Backend Auth Live
              </span>
            </div>

            <div>
              <h2 className="font-serif text-3xl font-semibold text-tertiary">Owner Sign In</h2>
              <p className="mt-1 text-sm text-on-surface-variant">
                Sign in with your Ceylonix Drive owner credentials to manage bookings and edit your website.
              </p>
            </div>

            <div className="rounded-xl bg-surface-container-low border border-outline-variant/60 p-3.5 text-xs text-on-surface-variant flex items-start gap-2.5">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-primary" />
              <span>
                <strong>Verified Database Authentication:</strong> Access is verified against Neon PostgreSQL using bcrypt password hashes and rotating JWT refresh tokens.
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                  Corporate Email Address *
                </label>
                <div className="relative">
                  <Mail className="h-4 w-4 text-outline absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@ceylonixdrive.com"
                    className={`${inputBaseClasses} pl-10`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                  Password *
                </label>
                <div className="relative">
                  <Lock className="h-4 w-4 text-outline absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your staff password"
                    className={`${inputBaseClasses} pl-10 pr-10`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-tertiary"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs font-medium text-on-surface-variant cursor-pointer">
                <input
                  type="checkbox"
                  checked={keepSession}
                  onChange={(e) => setKeepSession(e.target.checked)}
                  className="rounded border-outline-variant text-primary"
                />
                <span>Keep session active via secure httpOnly refresh cookie</span>
              </label>

              {error && (
                <div className="rounded-lg bg-error-container px-3.5 py-2.5 text-xs font-semibold text-on-error-container">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary-container px-5 py-3.5 text-sm font-bold text-white shadow-cta-blue hover:bg-tertiary transition-all disabled:opacity-60"
              >
                <span>{loading ? 'Authenticating...' : 'Sign In to Command Center'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <p className="text-center text-[11px] text-outline pt-4 border-t border-outline-variant/40">
              © 2026 Ceylonix Drive Tours (Pvt) Ltd. • Operations Security Standard
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
