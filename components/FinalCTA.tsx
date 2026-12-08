'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, Phone } from 'lucide-react';
import { BRAND, WORKSHOP_SCHEDULE } from '@/data/koastal';
import { MustardBrushUnderline } from './CoastalIcons';

interface FinalCTAProps {
  onBookSpot: () => void;
}

export default function FinalCTA({ onBookSpot }: FinalCTAProps) {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative -mt-px overflow-hidden min-h-[440px] sm:min-h-[490px] lg:min-h-[540px] flex flex-col justify-end items-center pt-28 pb-10 sm:pt-36 sm:pb-12 lg:pt-44 lg:pb-14"
    >
      {/* Seamless Cream Paper Above Wave Crest (matches #contact) & Clean Sand Below Shoreline (matches Footer) */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[54%] paper-texture"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] bg-[#F2E7D5]"
        aria-hidden="true"
      />

      {/* Isolated Teal Ocean Wave & Golden Shoreline Background Artwork (No Grayish Top Shadow) */}
      <div className="pointer-events-none absolute inset-0 select-none">
        <Image
          src="/images/Isolated Teal Wave and Golden Shoreline.png"
          alt="Isolated deep teal ocean wave with white seafoam meeting a golden sandy Goa shoreline"
          fill
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-center"
        />
        {/* Clean Top Edge Merge Into Upper Section Background (#F8F1E6) */}
        <div
          className="absolute inset-x-0 top-0 h-8 sm:h-11"
          style={{
            background:
              'linear-gradient(to bottom, #F8F1E6 0%, rgba(248, 241, 230, 0.88) 38%, rgba(248, 241, 230, 0) 100%)',
          }}
        />
        {/* Clean Bottom Edge Merge Into Footer Sand Background (#F2E7D5) */}
        <div
          className="absolute inset-x-0 bottom-0 h-7 sm:h-9"
          style={{
            background:
              'linear-gradient(to top, #F2E7D5 0%, rgba(242, 231, 213, 0.85) 38%, rgba(242, 231, 213, 0) 100%)',
          }}
        />
      </div>

      {/* Bottom-Aligned Content Positioned Cleanly Inside the Deep Teal Wave */}
      <div className="relative z-10 mx-auto w-full max-w-[900px] px-5 sm:px-8 text-center reveal-section">
        <p className="text-[10.5px] sm:text-[12px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#F2B488] drop-shadow-[0_1px_6px_rgba(6,38,34,0.45)]">
          YOUR NEXT CREATIVE ESCAPE
        </p>

        <h2
          id="final-cta-heading"
          className="relative mt-2.5 inline-block font-serif text-[clamp(2.05rem,7.8vw,3.1rem)] sm:text-[clamp(2.45rem,4.3vw,3.85rem)] font-normal leading-[1.08] tracking-[-0.01em] text-[#FFF9EF] drop-shadow-[0_2px_14px_rgba(6,38,34,0.48)] text-balance"
        >
          Ready to Get Creative{' '}
          <span className="relative inline-block pb-1.5 sm:pb-2">
            by the Beach?
            <span className="pointer-events-none absolute -bottom-0.5 left-0 right-0">
              <MustardBrushUnderline className="w-full h-2.5 sm:h-3" />
            </span>
          </span>
          <span
            className="pointer-events-none select-none hidden sm:inline-block absolute -right-14 -top-4 w-16"
            aria-hidden="true"
          >
            <Image
              src="/images/Teal Burst Accent Marks.png"
              alt=""
              width={96}
              height={64}
              referrerPolicy="no-referrer"
              className="w-full h-auto object-contain brightness-0 invert opacity-95"
            />
          </span>
        </h2>

        <p className="mx-auto mt-4 max-w-[600px] text-[15.5px] sm:text-[18px] leading-[1.64] text-[#FFF9EF]/95 drop-shadow-[0_1px_8px_rgba(6,38,34,0.45)]">
          Bring your imagination, explore something new and make colourful
          memories with Koastal Art Club.
        </p>

        <p className="mt-3 text-[12.5px] sm:text-[14px] font-medium tracking-[0.06em] uppercase text-[#F2B488] drop-shadow-[0_1px_8px_rgba(6,38,34,0.5)]">
          {WORKSHOP_SCHEDULE.summary}
        </p>

        <div className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onBookSpot}
            className="group inline-flex items-center justify-center gap-2 sm:gap-2.5 rounded-[4px] bg-[#F8F1E6] px-6 sm:px-8 py-3 sm:py-3.5 text-[14px] sm:text-[15px] font-semibold text-[#10483D] hover:bg-[#FFF9EF] active:scale-[0.98] transition-all cursor-pointer shadow-[0_12px_28px_-10px_rgba(10,36,30,0.45)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF9EF]"
          >
            <span>Book Your Spot</span>
            <ArrowRight className="h-4 w-4 text-[#BC6632] transition-transform duration-200 group-hover:translate-x-1" />
          </button>

          <a
            href={BRAND.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-[4px] border border-[#FFF9EF]/65 bg-[#10483D]/45 px-5 sm:px-7 py-3 sm:py-3.5 text-[14px] sm:text-[15px] font-medium text-[#FFF9EF] hover:bg-[#FFF9EF]/18 hover:border-[#FFF9EF] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF9EF]"
          >
            <Phone className="h-4 w-4 text-[#F2B488]" aria-hidden="true" />
            <span>Call {BRAND.phoneRaw}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
