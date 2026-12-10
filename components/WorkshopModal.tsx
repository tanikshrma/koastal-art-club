'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  Calendar,
  Check,
  MessageCircle,
  Palette,
  Phone,
  Users,
  X,
} from 'lucide-react';
import {
  BRAND,
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
  WORKSHOP_SCHEDULE,
  WORKSHOPS,
  type WorkshopItem,
} from '@/data/koastal';

interface WorkshopModalProps {
  workshop: WorkshopItem | null;
  onClose: () => void;
  onSelectWorkshop: (workshop: WorkshopItem) => void;
  onEnquire: (workshopTitle: string) => void;
}

export default function WorkshopModal({
  workshop,
  onClose,
  onSelectWorkshop,
  onEnquire,
}: WorkshopModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!workshop) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const rafId = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [workshop, onClose]);

  if (!workshop) return null;

  const whatsappUrl = buildWhatsAppUrl(
    WHATSAPP_MESSAGES.forWorkshop(workshop.title)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="workshop-modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#123B32]/55 backdrop-blur-xs"
        onClick={onClose}
      />

      {/* Modal Panel */}
      <div
        data-lenis-prevent
        className="relative z-10 flex max-h-[90vh] w-full max-w-[840px] flex-col overflow-hidden rounded-[4px] paper-texture border border-[#D8C5A8] shadow-2xl"
      >
        {/* Top Bar with All 10 Workshop Switcher Tabs */}
        <div className="flex items-center justify-between gap-4 border-b border-[#D8C5A8]/70 bg-[#F2E7D5]/80 px-5 sm:px-7 py-4">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pr-2">
            {WORKSHOPS.map((item) => {
              const active = item.id === workshop.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectWorkshop(item)}
                  className={`rounded-[4px] px-3 py-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#10483D] text-[#FFF9EF]'
                      : 'text-[#252525]/80 hover:bg-[#E7D8BE]/70 hover:text-[#10483D]'
                  }`}
                >
                  {item.title}
                </button>
              );
            })}
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-[#D8C5A8] bg-[#FFF9EF] text-[#10483D] hover:bg-[#10483D] hover:text-[#FFF9EF] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#10483D]"
            aria-label="Close workshop details"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-5 sm:p-7">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
            {/* Image & Schedule Info */}
            <div className="md:col-span-5">
              <div className="polaroid-card-sm rounded-[4px] p-2.5 pb-7">
                <div className="relative aspect-square w-full overflow-hidden bg-[#E7D8BE]">
                  {workshop.image ? (
                    <Image
                      src={workshop.image}
                      alt={workshop.imageAlt || workshop.title}
                      fill
                      sizes="(min-width: 768px) 320px, 90vw"
                      referrerPolicy="no-referrer"
                      className={`object-cover ${workshop.imageObjectPosition ?? 'object-center'}`}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center border border-[#D8C5A8]/65 bg-[#F2E7D5]/80 p-5 text-center">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#BC6632]/35 bg-[#FFF9EF]/80 text-[#BC6632]">
                        <Palette className="h-5.5 w-5.5 stroke-[1.6]" aria-hidden="true" />
                      </span>
                      <span className="mt-3 font-serif italic text-[19px] leading-[1.2] text-[#10483D]">
                        {workshop.title}
                      </span>
                      <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#252525]/55">
                        Workshop Photo Coming Soon
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4 rounded-[4px] border border-[#D8C5A8]/80 bg-[#F2E7D5]/65 p-3.5 text-[13px] leading-[1.55] text-[#252525]/85">
                <p className="flex items-center gap-2 font-semibold text-[#10483D]">
                  <Calendar className="h-3.5 w-3.5 text-[#BC6632]" aria-hidden="true" />
                  <span>{WORKSHOP_SCHEDULE.summary}</span>
                </p>
                <p className="mt-1">{WORKSHOP_SCHEDULE.venue}</p>
                <p className="mt-1.5 text-[12px] text-[#252525]/72">
                  {WORKSHOP_SCHEDULE.experience} &middot;{' '}
                  {WORKSHOP_SCHEDULE.materials}
                </p>
              </div>
            </div>

            {/* Details */}
            <div className="md:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#BC6632]">
                KOASTAL ART CLUB WORKSHOP
              </p>
              <h2
                id="workshop-modal-title"
                className="mt-1.5 font-serif text-[30px] sm:text-[36px] font-normal leading-[1.08] text-[#10483D]"
              >
                {workshop.title}
              </h2>

              <p className="mt-3 text-[15px] sm:text-[15.5px] leading-[1.65] text-[#252525]/90">
                {workshop.whatYouWillCreate}
              </p>

              <div className="mt-5 space-y-4 border-t border-[#D8C5A8]/70 pt-5">
                <div>
                  <h3 className="flex items-center gap-2 text-[14px] font-normal uppercase tracking-[0.1em] text-[#10483D]">
                    <Palette className="h-4 w-4 text-[#BC6632]" aria-hidden="true" />
                    <span>All Materials Included</span>
                  </h3>
                  <ul className="mt-2.5 space-y-2">
                    {workshop.materialsIncluded.map((material) => (
                      <li
                        key={material}
                        className="flex items-start gap-2.5 text-[14.5px] text-[#252525]/88"
                      >
                        <Check
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-[#BC6632]"
                          aria-hidden="true"
                        />
                        <span>{material}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="flex items-center gap-2 text-[14px] font-normal uppercase tracking-[0.1em] text-[#10483D]">
                    <Users className="h-4 w-4 text-[#BC6632]" aria-hidden="true" />
                    <span>Who It&apos;s For</span>
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#252525]/85">
                    {workshop.whoIsItFor}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#10483D] px-5 py-3 text-[14.5px] font-medium text-[#FFF9EF] hover:bg-[#123B32] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => onEnquire(workshop.title)}
                  className="inline-flex items-center justify-center gap-2 rounded-[4px] border border-[#10483D]/55 bg-[#FFF9EF] px-5 py-3 text-[14.5px] font-medium text-[#10483D] hover:bg-[#F2E7D5] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Prepare Enquiry</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center justify-center gap-1.5 rounded-[4px] border border-[#D8C5A8] bg-[#FFF9EF]/70 px-4 py-3 text-[14px] font-medium text-[#10483D] hover:bg-[#F2E7D5] transition-colors whitespace-nowrap"
                >
                  <Phone className="h-3.5 w-3.5 text-[#BC6632]" aria-hidden="true" />
                  <span>{BRAND.phoneRaw}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
