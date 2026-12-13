'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { FormField, inputBaseClasses } from '@/components/ui/FormField';
import { useToast } from '@/context/ToastContext';
import { ApiError, publicApi } from '@/services/apiClient';

export function ContactForm() {
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Private Tour Inquiry');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || message.trim().length < 10) {
      setError('Please enter your name, email address, and a message (at least 10 characters).');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await publicApi.submitContact({
        fullName: name.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        subject,
        message: message.trim(),
      });
      setSubmitted(true);
      showToast(
        'Inquiry Received',
        'Our Colombo concierge desk responds within 30 minutes.',
        'success'
      );
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : 'Unable to send your message. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl card-surface p-8 text-center space-y-3">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EBF7EE] text-[#1E7E34]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="font-serif text-2xl font-semibold text-tertiary">
          Message Sent to Concierge Desk
        </h3>
        <p className="text-sm text-on-surface-variant max-w-md mx-auto">
          Thank you, {name}. Your inquiry has been recorded with our Colombo concierge desk. For immediate assistance, reach us on WhatsApp at +94 77 123 4567.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setMessage('');
          }}
          className="mt-2 rounded-lg border border-outline-variant px-5 py-2 text-xs font-bold text-tertiary hover:bg-surface-container-low"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl card-surface p-6 sm:p-8 space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField label="Your Name" required>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John / Jane Doe"
            className={inputBaseClasses}
          />
        </FormField>
        <FormField label="Email Address" required>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className={inputBaseClasses}
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField label="WhatsApp / Phone">
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+44 7700 900000"
            className={inputBaseClasses}
          />
        </FormField>
        <FormField label="Inquiry Topic">
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className={inputBaseClasses}
          >
            <option>Private Tour Inquiry</option>
            <option>BIA Airport VIP Transfer</option>
            <option>Day Excursion Availability</option>
            <option>Corporate / Diplomatic Fleet</option>
          </select>
        </FormField>
      </div>

      <FormField label="Travel Details or Question" required>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us your arrival date, group size, and desired destinations..."
          className={inputBaseClasses}
        />
      </FormField>

      {error && <p className="text-xs font-semibold text-error">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-container px-6 py-3 text-sm font-bold text-white shadow-cta-blue hover:bg-tertiary transition-all disabled:opacity-60"
      >
        <span>{submitting ? 'Sending...' : 'Send Message'}</span>
        <Send className="h-4 w-4" />
      </button>
    </form>
  );
}
