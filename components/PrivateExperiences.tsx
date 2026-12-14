'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { BRAND, buildWhatsAppUrl, WHATSAPP_MESSAGES } from '@/data/koastal';
import { MustardBrushUnderline } from './CoastalIcons';

interface PrivateExperiencesProps {
  onPlanPrivateWorkshop: () => void;
}

export default function PrivateExperiences({
  onPlanPrivateWorkshop,
}: PrivateExperiencesProps) {
  const privateWhatsAppUrl = buildWhatsAppUrl(
    WHATSAPP_MESSAGES.privateWorkshop
  );

  return (
    <section
      id="private-events"
      className="relative overflow-hidden paper-texture py-16 sm:py-20 lg:py-[108px] scroll-mt-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14 xl:px-[70px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-12 xl:gap-16">
          {/* Left Column: Private Workshops Copy & Actions */}
          <div className="lg:col-span-5 reveal-section">
            <p className="text-[10.5px] sm:text-[12px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#BC6632]">
              MAKE IT YOUR OWN
            </p>

            <h2 className="mt-2.5 sm:mt-3.5 font-serif text-[clamp(2rem,7.5vw,3.1rem)] sm:text-[clamp(2.45rem,4vw,3.65rem)] font-normal leading-[1.08] tracking-[-0.01em] text-[#10483D] text-balance">
              Your People.{' '}
              <br className="hidden lg:inline" />
              <span className="lg:relative lg:inline-block lg:pb-2">
                Your Creative{' '}
                <span className="relative inline-block pb-1.5 lg:pb-0">
                  Experience.
                  <span className="pointer-events-none absolute -bottom-0.5 left-0 right-0 lg:hidden">
                    <MustardBrushUnderline className="w-full h-2.5" />
                  </span>
                </span>
                <span className="pointer-events-none hidden lg:block absolute -bottom-0.5 left-0 right-0">
                  <MustardBrushUnderline className="w-full h-3" />
                </span>
              </span>
            </h2>

            <p className="mt-5 max-w-[470px] text-[15.5px] sm:text-[17px] leading-[1.68] text-[#252525]/90">
              Looking for a more personal creative experience? Private workshops
              are available. Get in touch with Koastal Art Club to discuss your
              preferred activity and workshop requirements.
            </p>

            <p className="mt-4 text-[13px] sm:text-[14px] font-medium text-[#10483D]/85">
              Beginner-friendly &middot; All materials included &middot; Tailored
              to your preferred creative activity
            </p>

            <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={onPlanPrivateWorkshop}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 sm:gap-2.5 rounded-[4px] bg-[#10483D] px-5 sm:px-7 py-3 sm:py-3.5 text-[13.5px] sm:text-[15px] font-medium text-[#FFF9EF] hover:bg-[#123B32] active:scale-[0.98] transition-all cursor-pointer shadow-[0_8px_20px_-10px_rgba(16,72,61,0.55)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D]"
              >
                <span>Enquire About Private Workshops</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={privateWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] border border-[#10483D]/55 bg-[#FFF9EF]/85 px-5 py-3 sm:py-3.5 text-[13.5px] sm:text-[14.5px] font-medium text-[#10483D] hover:bg-[#10483D] hover:text-[#FFF9EF] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            </div>

            <p className="mt-4 text-[13.5px] text-[#252525]/80">
              Prefer to call? Reach us at{' '}
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center gap-1 font-semibold text-[#10483D] hover:underline underline-offset-4 decoration-[#BC6632]"
              >
                <Phone className="h-3.5 w-3.5 text-[#BC6632]" aria-hidden="true" />
                <span>{BRAND.phoneDisplay}</span>
              </a>
            </p>
          </div>

          {/* Right Column: Rotated Polaroid Frame with Masking Tape, Hand-Drawn Accents & Hibiscus */}
          <div className="lg:col-span-7 relative flex justify-center lg:justify-end">
            <div className="polaroid-float relative w-full max-w-[300px] sm:max-w-[390px] lg:max-w-[450px] px-2 sm:px-6 pt-5 sm:pt-6 pb-8">
              {/* Hand-Drawn Teal Burst Accent Top-Left */}
              <div
                className="pointer-events-none select-none hidden sm:block absolute -left-5 top-5 z-10 w-16 -scale-x-100 -rotate-[12deg]"
                aria-hidden="true"
              >
                <Image
                  src="/images/Teal Burst Accent Marks.png"
                  alt=""
                  width={96}
                  height={64}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain"
                />
              </div>

              {/* Hand-Drawn Teal Burst Accent Right */}
              <div
                className="pointer-events-none select-none hidden sm:block absolute -right-5 bottom-24 z-10 w-16 rotate-[28deg]"
                aria-hidden="true"
              >
                <Image
                  src="/images/Teal Burst Accent Marks.png"
                  alt=""
                  width={96}
                  height={64}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain"
                />
              </div>

              {/* Masking Tape Centered at Top */}
              <div
                className="pointer-events-none select-none absolute left-1/2 top-0.5 z-20 -translate-x-1/2 rotate-[2deg] w-28 sm:w-40 lg:w-44"
                aria-hidden="true"
              >
                <Image
                  src="/images/textures/masking-tape.svg"
                  alt=""
                  width={180}
                  height={48}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto drop-shadow-xs"
                />
              </div>

              {/* Rotated Cream Polaroid Frame */}
              <div className="polaroid-reveal polaroid-frame relative rotate-[2deg] rounded-[4px] p-2.5 sm:p-4 pb-8 sm:pb-12 transition-transform duration-500 hover:rotate-[0.6deg]">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E9DEC8]">
                  <Image
                    src="/images/gallery/group-tropical-shells.webp"
                    alt="Five smiling friends outdoors amidst tropical greenery proudly displaying their hand-painted coastal scallop shells after a Koastal Art Club workshop"
                    fill
                    sizes="(min-width: 1024px) 430px, (min-width: 640px) 370px, 285px"
                    referrerPolicy="no-referrer"
                    className="object-cover object-[50%_20%]"
                  />
                </div>
              </div>

              {/* Vibrant Hibiscus Flower Overlapping Lower-Right Corner */}
              <div
                className="pointer-events-none select-none absolute -bottom-2 -right-2 sm:-bottom-4 sm:-right-7 z-20 w-24 sm:w-36 md:w-44 drop-shadow-[0_10px_18px_rgba(34,28,18,0.16)] -scale-x-100"
                aria-hidden="true"
              >
                <Image
                  src="/images/hibiscus.png"
                  alt=""
                  width={200}
                  height={200}
                  sizes="(min-width: 768px) 176px, (min-width: 640px) 144px, 96px"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
