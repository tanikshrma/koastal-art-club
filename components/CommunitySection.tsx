'use client';

import React from 'react';
import Image from 'next/image';
import { MessageCircle, Phone } from 'lucide-react';
import { BRAND, buildWhatsAppUrl, WHATSAPP_MESSAGES } from '@/data/koastal';
import { MustardBrushUnderline } from './CoastalIcons';

export default function CommunitySection() {
  const whatsappHref =
    BRAND.whatsappCommunityUrl || buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <div className="reveal-section flex flex-col-reverse sm:flex-row items-center gap-7 xl:gap-9 lg:pr-8 xl:pr-12">
      {/* Organic Hand-Torn Cutout Photograph of Flamingo Heart Canvas Painting */}
      <div className="community-portrait-reveal relative w-[200px] sm:w-[205px] lg:w-[196px] xl:w-[224px] aspect-[800/1153] shrink-0">
        <Image
          src="/images/flamingo-heart-canvas-painting.webp"
          alt="Artist hand-painting a coastal canvas of two pink flamingos forming a heart amidst tropical palm leaves on sunlit sand"
          fill
          sizes="(min-width: 1280px) 224px, (min-width: 1024px) 196px, 205px"
          referrerPolicy="no-referrer"
          className="object-contain drop-shadow-[0_14px_24px_rgba(16,72,61,0.16)]"
        />
      </div>

      {/* Community & Direct Contact Content */}
      <div className="text-center sm:text-left">
        <p className="text-[10.5px] sm:text-[12px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#BC6632]">
          JOIN THE CREATIVE TABLE
        </p>

        <h2 className="mt-2.5 font-serif text-[clamp(2.05rem,7.4vw,2.75rem)] sm:text-[clamp(2.15rem,3vw,2.75rem)] font-normal leading-[1.08] tracking-[-0.01em] text-[#10483D] text-balance">
          Come for the Art.
          <br />
          Stay{' '}
          <span className="relative inline-block pb-1.5 sm:pb-2">
            for the People.
            <span className="pointer-events-none absolute -bottom-0.5 left-0 right-0">
              <MustardBrushUnderline className="w-full h-2.5 sm:h-3" />
            </span>
          </span>
        </h2>

        <div className="mt-4 space-y-3.5 text-[15.5px] sm:text-[16px] leading-[1.66] text-[#252525]/88">
          <p>
            Join us every Wednesday and Saturday from 4 PM to 6 PM at Marquis
            Beach Resort for beginner-friendly creative sessions exclusively
            for resort guests in a coastal setting.
          </p>
          <p>
            Have a question about activities, group enquiries, or private
            workshops? Reach out directly on WhatsApp or give us a call.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center sm:justify-start gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#10483D] px-5 sm:px-6 py-3 text-[14.5px] sm:text-[15px] font-medium text-[#FFF9EF] hover:bg-[#123B32] active:scale-[0.98] transition-all shadow-[0_8px_20px_-10px_rgba(16,72,61,0.55)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Message on WhatsApp</span>
          </a>

          <a
            href={BRAND.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-[4px] border border-[#10483D]/55 bg-[#FFF9EF]/85 px-5 py-3 text-[14.5px] sm:text-[15px] font-medium text-[#10483D] hover:bg-[#10483D] hover:text-[#FFF9EF] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D]"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{BRAND.phoneRaw}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
