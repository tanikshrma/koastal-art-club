'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Info,
  Instagram,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  BRAND,
  buildWhatsAppUrl,
  WORKSHOP_SCHEDULE,
  WORKSHOPS,
} from '@/data/koastal';

interface EnquiryModalProps {
  isOpen: boolean;
  initialTopic: string;
  onClose: () => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  groupSize?: string;
  message?: string;
}

const TOPIC_OPTIONS = [
  'Upcoming Coastal Workshops',
  ...WORKSHOPS.map((w) => w.title),
  'Private Creative Workshop',
  'General Enquiry',
];

export default function EnquiryModal({
  isOpen,
  initialTopic,
  onClose,
}: EnquiryModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(
    TOPIC_OPTIONS.includes(initialTopic)
      ? initialTopic
      : 'Upcoming Coastal Workshops'
  );
  const [topicOpen, setTopicOpen] = useState(false);
  const [groupSize, setGroupSize] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [draftPrepared, setDraftPrepared] = useState(false);
  const [copied, setCopied] = useState(false);

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const topicContainerRef = useRef<HTMLDivElement>(null);
  const topicOpenRef = useRef(false);

  useEffect(() => {
    topicOpenRef.current = topicOpen;
  }, [topicOpen]);

  useEffect(() => {
    if (!topicOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (
        topicContainerRef.current &&
        !topicContainerRef.current.contains(e.target as Node)
      ) {
        setTopicOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [topicOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const rafId = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (topicOpenRef.current) {
          setTopicOpen(false);
          return;
        }
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (groupSize.trim() !== '') {
      const parsed = Number(groupSize);
      if (!Number.isInteger(parsed) || parsed < 1 || parsed > 100) {
        nextErrors.groupSize =
          'Group size must be a whole number between 1 and 100.';
      }
    }
    if (message.trim().length < 10) {
      nextErrors.message =
        'Please share a short note about what you are looking for (at least 10 characters).';
    }
    return nextErrors;
  };

  const formattedDraft = [
    `Hi Koastal Art Club!`,
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    `Interest: ${topic}`,
    groupSize.trim() ? `Group Size: ${groupSize.trim()}` : null,
    `Message: ${message.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setDraftPrepared(true);
    }
  };

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(formattedDraft);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
    >
      <div
        className="absolute inset-0 bg-[#123B32]/55 backdrop-blur-xs"
        onClick={onClose}
      />

      <div
        data-lenis-prevent
        className="relative z-10 flex max-h-[90vh] w-full max-w-[560px] flex-col overflow-hidden rounded-[4px] paper-texture border border-[#D8C5A8] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#D8C5A8]/70 bg-[#F2E7D5]/85 px-6 py-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#BC6632]">
              KOASTAL ART CLUB &middot; MARQUIS BEACH RESORT
            </p>
            <h2
              id="enquiry-modal-title"
              className="mt-1 font-serif text-[30px] font-normal leading-[1.08] text-[#10483D]"
            >
              Book Your Spot
            </h2>
            <p className="mt-1 text-[12.5px] font-medium text-[#252525]/75">
              {WORKSHOP_SCHEDULE.summary}
            </p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-[#D8C5A8] bg-[#FFF9EF] text-[#10483D] hover:bg-[#10483D] hover:text-[#FFF9EF] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#10483D]"
            aria-label="Close workshop enquiry modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-6 py-5">
          {!draftPrepared ? (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Name */}
              <div>
                <label
                  htmlFor="enquiry-name"
                  className="block text-[13.5px] font-semibold text-[#10483D]"
                >
                  Your Name *
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors({ ...errors, name: undefined });
                  }}
                  placeholder="Enter your full name"
                  className="mt-1.5 w-full rounded-[4px] border border-[#D8C5A8] bg-[#FFF9EF] px-4 py-2.5 text-[15px] text-[#252525] placeholder:text-[#252525]/45 focus:border-[#10483D] focus:outline-none"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={
                    errors.name ? 'enquiry-name-error' : undefined
                  }
                />
                {errors.name && (
                  <p
                    id="enquiry-name-error"
                    role="alert"
                    className="mt-1 text-[12.5px] font-medium text-[#A9352A]"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="enquiry-email"
                  className="block text-[13.5px] font-semibold text-[#10483D]"
                >
                  Email Address *
                </label>
                <input
                  id="enquiry-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email)
                      setErrors({ ...errors, email: undefined });
                  }}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-[4px] border border-[#D8C5A8] bg-[#FFF9EF] px-4 py-2.5 text-[15px] text-[#252525] placeholder:text-[#252525]/45 focus:border-[#10483D] focus:outline-none"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? 'enquiry-email-error' : undefined
                  }
                />
                {errors.email && (
                  <p
                    id="enquiry-email-error"
                    role="alert"
                    className="mt-1 text-[12.5px] font-medium text-[#A9352A]"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Interest & Group Size */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div ref={topicContainerRef} className="relative sm:col-span-8">
                  <label
                    id="enquiry-topic-label"
                    className="block text-[13.5px] font-semibold text-[#10483D]"
                  >
                    Workshop or Experience
                  </label>
                  <button
                    id="enquiry-topic"
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={topicOpen}
                    aria-labelledby="enquiry-topic-label enquiry-topic"
                    onClick={() => setTopicOpen((prev) => !prev)}
                    className={`mt-1.5 flex w-full items-center justify-between gap-2 rounded-[4px] border bg-[#FFF9EF] px-4 py-2.5 text-left text-[15px] text-[#252525] transition-colors cursor-pointer focus:outline-none ${
                      topicOpen
                        ? 'border-[#10483D]'
                        : 'border-[#D8C5A8] focus:border-[#10483D]'
                    }`}
                  >
                    <span className="truncate">{topic}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#10483D] transition-transform duration-200 ${
                        topicOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {topicOpen && (
                    <ul
                      data-lenis-prevent
                      role="listbox"
                      aria-labelledby="enquiry-topic-label"
                      className="absolute left-0 right-0 z-30 mt-1.5 max-h-[210px] overflow-y-auto rounded-[4px] border border-[#D8C5A8] bg-[#FFF9EF] py-1 shadow-[0_14px_30px_-10px_rgba(16,72,61,0.28)]"
                    >
                      {TOPIC_OPTIONS.map((opt) => {
                        const isSelected = opt === topic;
                        return (
                          <li key={opt} role="option" aria-selected={isSelected}>
                            <button
                              type="button"
                              onClick={() => {
                                setTopic(opt);
                                setTopicOpen(false);
                              }}
                              className={`flex w-full items-center justify-between gap-2 px-4 py-2 text-left text-[14.5px] transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-[#10483D] font-medium text-[#FFF9EF]'
                                  : 'text-[#252525] hover:bg-[#F2E7D5] hover:text-[#10483D]'
                              }`}
                            >
                              <span className="truncate">{opt}</span>
                              {isSelected && (
                                <Check
                                  className="h-4 w-4 shrink-0 text-[#FFF9EF]"
                                  aria-hidden="true"
                                />
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>

                <div className="sm:col-span-4">
                  <label
                    htmlFor="enquiry-group"
                    className="block text-[13.5px] font-semibold text-[#10483D]"
                  >
                    Group Size
                  </label>
                  <input
                    id="enquiry-group"
                    type="number"
                    min={1}
                    max={100}
                    value={groupSize}
                    onChange={(e) => {
                      setGroupSize(e.target.value);
                      if (errors.groupSize)
                        setErrors({ ...errors, groupSize: undefined });
                    }}
                    placeholder="Optional"
                    className="mt-1.5 w-full rounded-[4px] border border-[#D8C5A8] bg-[#FFF9EF] px-4 py-2.5 text-[15px] text-[#252525] placeholder:text-[#252525]/45 focus:border-[#10483D] focus:outline-none tabular-nums"
                    aria-invalid={Boolean(errors.groupSize)}
                    aria-describedby={
                      errors.groupSize ? 'enquiry-group-error' : undefined
                    }
                  />
                </div>
              </div>
              {errors.groupSize && (
                <p
                  id="enquiry-group-error"
                  role="alert"
                  className="-mt-2 text-[12.5px] font-medium text-[#A9352A]"
                >
                  {errors.groupSize}
                </p>
              )}

              {/* Message */}
              <div>
                <label
                  htmlFor="enquiry-message"
                  className="block text-[13.5px] font-semibold text-[#10483D]"
                >
                  Your Message *
                </label>
                <textarea
                  id="enquiry-message"
                  rows={3}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message)
                      setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Share your preferred Wednesday/Saturday date, activity interest, or private workshop request..."
                  className="mt-1.5 w-full rounded-[4px] border border-[#D8C5A8] bg-[#FFF9EF] px-4 py-2.5 text-[15px] text-[#252525] placeholder:text-[#252525]/45 focus:border-[#10483D] focus:outline-none resize-none"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'enquiry-message-error' : undefined
                  }
                />
                {errors.message && (
                  <p
                    id="enquiry-message-error"
                    role="alert"
                    className="mt-1 text-[12.5px] font-medium text-[#A9352A]"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[14px] font-medium text-[#10483D] hover:underline"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span>DM {BRAND.instagramHandle}</span>
                </a>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-[4px] bg-[#10483D] px-6 py-3 text-[15px] font-medium text-[#FFF9EF] hover:bg-[#123B32] transition-colors cursor-pointer"
                >
                  Prepare Enquiry Message
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-5">
              {/* Honest Frontend-Only Notice — Never fakes a backend booking confirmation */}
              <div className="flex items-start gap-3 rounded-[4px] border border-[#D8C5A8] bg-[#FFF9EF] p-4 text-[14px] leading-[1.58] text-[#252525]">
                <Info
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#BC6632]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-[#10483D]">
                    Enquiry draft ready — send directly to confirm
                  </p>
                  <p className="mt-1 text-[#252525]/85">
                    This website does not submit automated bookings. Send your
                    prepared note below via WhatsApp or Instagram, or call{' '}
                    {BRAND.phoneRaw} to check availability.
                  </p>
                </div>
              </div>

              {/* Formatted Enquiry Preview */}
              <div className="rounded-[4px] border border-[#D8C5A8]/80 bg-[#F2E7D5]/65 p-4">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#10483D]/80">
                  Formatted Enquiry Note
                </p>
                <pre className="mt-2 whitespace-pre-wrap font-sans text-[14px] leading-[1.6] text-[#252525]">
                  {formattedDraft}
                </pre>
              </div>

              {/* Real Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsAppUrl(formattedDraft)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-[4px] bg-[#10483D] px-5 py-3 text-[14.5px] font-medium text-[#FFF9EF] hover:bg-[#123B32] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send on WhatsApp</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyDraft}
                  aria-live="polite"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-[4px] border border-[#10483D]/50 bg-[#FFF9EF] px-5 py-3 text-[14.5px] font-medium text-[#10483D] hover:bg-[#F2E7D5] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#10483D]" />
                      <span>Copied Message</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-[4px] border border-[#286D65]/40 bg-[#FFF9EF] px-5 py-2.5 text-[14px] font-medium text-[#286D65] hover:bg-[#F2E7D5] transition-colors"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>Message on Instagram ({BRAND.instagramHandle})</span>
              </a>

              <div className="pt-1 text-center">
                <button
                  type="button"
                  onClick={() => setDraftPrepared(false)}
                  className="text-[13.5px] font-medium text-[#10483D] hover:underline cursor-pointer"
                >
                  Edit enquiry details
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
