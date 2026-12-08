import React from 'react';
import Image from 'next/image';
import { ArrowRight, Instagram } from 'lucide-react';
import { BRAND } from '@/data/koastal';
import { MustardBrushUnderline } from './CoastalIcons';

export default function InstagramSection() {
  return (
    <div className="reveal-section relative lg:pl-10 xl:pl-12 pt-10 lg:pt-0 border-t lg:border-t-0 lg:border-l border-[#D8C5A8]/85 text-center sm:text-left">
      {/* Subtle Hand-Drawn Golden Scallop Shell Illustration on Right */}
      <div
        className="pointer-events-none select-none hidden sm:block absolute right-0 top-1/2 -translate-y-1/2 w-28 xl:w-36 opacity-90 mix-blend-multiply"
        aria-hidden="true"
      >
        <Image
          src="/images/Hand-Drawn Golden Scallop Shell.png"
          alt=""
          width={160}
          height={150}
          sizes="(min-width: 1280px) 144px, 112px"
          referrerPolicy="no-referrer"
          className="w-full h-auto object-contain"
        />
      </div>

      <div className="relative z-10 sm:pr-28 xl:pr-36">
        <p className="text-[10.5px] sm:text-[12px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#BC6632]">
          A LITTLE COASTAL MAGIC ON YOUR FEED
        </p>

        <h2 className="mt-2.5 font-serif text-[clamp(2.05rem,7.4vw,2.75rem)] sm:text-[clamp(2.15rem,3vw,2.75rem)] font-normal leading-[1.08] tracking-[-0.01em] text-[#10483D] text-balance">
          Follow{' '}
          <span className="relative inline-block pb-1.5 sm:pb-2">
            the Colour.
            <span className="pointer-events-none absolute -bottom-0.5 left-0 right-0">
              <MustardBrushUnderline className="w-full h-2.5 sm:h-3" />
            </span>
          </span>
        </h2>

        <p className="mt-4 text-[15.5px] sm:text-[16px] leading-[1.66] text-[#252525]/88">
          From behind-the-scenes moments to handmade creations and upcoming
          workshops, there&apos;s always something creative happening.
        </p>

        <a
          href={BRAND.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2.5 text-[16px] font-semibold text-[#252525] hover:text-[#10483D] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10483D] rounded-sm"
        >
          <Instagram className="h-5 w-5 text-[#10483D]" aria-hidden="true" />
          <span>{BRAND.instagramHandle}</span>
        </a>

        <div className="mt-5">
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-[4px] border border-[#10483D]/55 bg-[#FFF9EF]/85 px-6 py-3 text-[15px] font-medium text-[#10483D] hover:bg-[#10483D] hover:text-[#FFF9EF] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D]"
          >
            <span>Follow Us on Instagram</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
