'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, X } from 'lucide-react';
import { PARTNERS } from '@/data/koastal';
import { MustardBrushUnderline } from './CoastalIcons';

interface AboutSectionProps {
  onDiscoverWorkshops: () => void;
}

export default function AboutSection({
  onDiscoverWorkshops,
}: AboutSectionProps) {
  return (
    <section
      id="our-story"
      className="relative overflow-hidden py-14 sm:py-20 lg:py-[104px] scroll-mt-20"
    >
      {/* Subtle Background-Style Coastal Beach Hut & Palm Tree Sketch on Far Right */}
      <div
        className="pointer-events-none select-none hidden lg:block absolute -right-8 xl:-right-4 bottom-2 xl:bottom-4 z-0 w-[340px] xl:w-[440px] 2xl:w-[500px] opacity-[0.34] xl:opacity-[0.42] mix-blend-multiply"
        aria-hidden="true"
      >
        <Image
          src="/images/Sketchy Beach Hut with Surfboard and Palm Tree.png"
          alt=""
          width={500}
          height={333}
          sizes="(min-width: 1536px) 500px, (min-width: 1280px) 440px, 340px"
          referrerPolicy="no-referrer"
          className="w-full h-auto object-contain"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-14 xl:px-[70px]">
        {/* Subtle Editorial Collaboration Band: Koastal Art Club × Marquis Beach Resort */}
        <div className="reveal-section mb-14 sm:mb-20 lg:mb-24 pb-10 sm:pb-12 border-b border-[#D8C5A8]/70">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-7 lg:gap-10">
            <div className="lg:col-span-6 text-center lg:text-left">
              <p className="text-[10.5px] sm:text-[12px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#BC6632]">
                CREATIVITY MEETS THE COAST
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.85rem,6.8vw,2.65rem)] sm:text-[clamp(2.2rem,3.4vw,3.05rem)] font-normal leading-[1.08] tracking-[-0.01em] text-[#10483D] text-balance">
                Art, Community &amp;{' '}
                <span className="relative inline-block pb-1.5">
                  Coastal Experiences.
                  <span className="pointer-events-none absolute -bottom-0.5 left-0 right-0">
                    <MustardBrushUnderline className="w-full h-2 sm:h-2.5" />
                  </span>
                </span>
              </h2>
              <p className="mt-3.5 max-w-[540px] mx-auto lg:mx-0 text-[14px] sm:text-[15.5px] leading-[1.65] text-[#252525]/88">
                Koastal Art Club brings creative art workshops to a beautiful
                coastal setting in collaboration with Marquis Beach Resort.
                Exclusively for Marquis Beach Resort guests, discover a
                welcoming space to explore art, try something new and create
                handmade memories.
              </p>
            </div>

            {/* Official Partner Logo Lockup (Koastal Art Club × Marquis Beach Resort) */}
            <div className="lg:col-span-6 flex flex-col items-center lg:items-end justify-center">
              <div className="inline-flex flex-col items-center">
                <div className="flex items-center justify-center gap-2 sm:gap-4 lg:gap-5">
                  <div className="relative h-[112px] w-[112px] sm:h-[152px] sm:w-[152px] lg:h-[172px] lg:w-[172px] shrink-0 overflow-hidden">
                    <Image
                      src={PARTNERS.koastalLogo}
                      alt="Koastal Art Club official logo"
                      fill
                      sizes="(min-width: 1024px) 260px, (min-width: 640px) 220px, 170px"
                      quality={95}
                      referrerPolicy="no-referrer"
                      className="object-contain scale-[1.38]"
                    />
                  </div>

                  {/* Clean Collaboration Cross Icon */}
                  <span
                    className="flex items-center justify-center shrink-0 text-[#BC6632] select-none"
                    aria-hidden="true"
                  >
                    <X className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 stroke-[2.15]" />
                  </span>

                  <div className="relative h-[120px] w-[120px] sm:h-[162px] sm:w-[162px] lg:h-[184px] lg:w-[184px] shrink-0 overflow-hidden mix-blend-multiply">
                    <Image
                      src={PARTNERS.marquisLogo}
                      alt="Marquis Beach Resort Goa official logo"
                      fill
                      sizes="(min-width: 1024px) 420px, (min-width: 640px) 360px, 280px"
                      quality={95}
                      referrerPolicy="no-referrer"
                      className="object-contain scale-[2.2]"
                    />
                  </div>
                </div>

                <p className="mt-3 text-[11px] sm:text-[12px] font-medium tracking-[0.14em] uppercase text-[#252525]/75 text-center">
                  KOASTAL ART CLUB &middot; MARQUIS BEACH RESORT
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Preserved About Story Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 sm:gap-12 lg:gap-14 xl:gap-16">
          {/* Desktop Left / Mobile Second: Rotated Polaroid Workshop Photo + Masking Tape + Hibiscus + Waves */}
          <div className="order-2 lg:order-1 lg:col-span-6 relative flex justify-center lg:justify-start">
            <div className="polaroid-float relative w-full max-w-[330px] sm:max-w-[460px] lg:max-w-[540px] px-2 sm:px-4 pt-4 sm:pt-5 pb-8 sm:pb-10">
              {/* Masking Tape at Top Center */}
              <div
                className="pointer-events-none select-none absolute left-1/2 top-0 z-20 -translate-x-1/2 -rotate-[2deg] w-28 sm:w-40 lg:w-44"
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
              <div className="polaroid-reveal polaroid-frame relative -rotate-[2deg] lg:-rotate-[2.4deg] rounded-[4px] p-2.5 sm:p-4 pb-8 sm:pb-12 transition-transform duration-500 hover:-rotate-[1deg]">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E9DEC8]">
                  <Image
                    src="/images/Coastal Shell Palette Artistry.png"
                    alt="Two signature Koastal Art Club artist palettes filled with painted scallop shell wells, pearls, and fine brushes in warm coastal light"
                    fill
                    sizes="(min-width: 1024px) 46vw, 92vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Hibiscus Flower Overlapping Lower-Left Corner */}
              <div
                className="pointer-events-none select-none absolute -bottom-2 -left-4 sm:-bottom-4 sm:-left-9 z-20 w-24 sm:w-36 md:w-44 drop-shadow-[0_10px_18px_rgba(34,28,18,0.16)]"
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

              {/* Delicate Teal Hand-Drawn Wave Lines Below Polaroid */}
              <div
                className="pointer-events-none select-none absolute -bottom-1 right-2 sm:right-auto sm:left-[44%] z-10 w-24 sm:w-36"
                aria-hidden="true"
              >
                <Image
                  src="/images/illustrations/teal-waves.svg"
                  alt=""
                  width={160}
                  height={52}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>

          {/* Desktop Right / Mobile First: Editorial Story Content + Mobile Bottom-Right Background Beach Hut Sketch */}
          <div className="order-1 lg:order-2 lg:col-span-6 relative lg:pl-2 xl:pl-4 pb-8 sm:pb-10 lg:pb-0 reveal-section">
            {/* Mobile & Tablet Subtle Background Beach Hut & Palm Tree Sketch at Bottom Right */}
            <div
              className="pointer-events-none select-none lg:hidden absolute -right-6 sm:-right-4 bottom-0 z-0 w-[220px] min-[400px]:w-[250px] sm:w-[300px] opacity-[0.26] sm:opacity-[0.34] mix-blend-multiply"
              aria-hidden="true"
            >
              <Image
                src="/images/Sketchy Beach Hut with Surfboard and Palm Tree.png"
                alt=""
                width={320}
                height={320}
                sizes="(min-width: 640px) 300px, 250px"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain"
              />
            </div>

            <div className="relative z-10 w-full">
              <p className="text-[10.5px] sm:text-[12px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#BC6632]">
                HELLO, CREATIVE SOUL!
              </p>

              <h2 className="mt-2.5 sm:mt-3.5 font-serif text-[clamp(2rem,7.5vw,3.1rem)] sm:text-[clamp(2.45rem,4vw,3.65rem)] font-normal leading-[1.08] tracking-[-0.01em] text-[#10483D] text-balance">
                More Than Art.{' '}
                <br className="hidden lg:inline" />
                <span className="lg:relative lg:inline-block lg:pb-2">
                  It&apos;s a{' '}
                  <span className="relative inline-block pb-1.5 lg:pb-0">
                    Feeling.
                    <span className="pointer-events-none absolute -bottom-0.5 left-0 right-0 lg:hidden">
                      <MustardBrushUnderline className="w-full h-2.5" />
                    </span>
                  </span>
                  <span className="pointer-events-none hidden lg:block absolute -bottom-0.5 left-0 right-0">
                    <MustardBrushUnderline className="w-full h-3" />
                  </span>
                </span>
              </h2>

              <div className="mt-4 sm:mt-6 space-y-3.5 sm:space-y-4 text-[14.5px] sm:text-[16px] lg:text-[17px] leading-[1.64] sm:leading-[1.72] text-[#252525] max-w-[560px]">
                <p>
                  Discover the joy of creating something with your own hands.
                  From colourful seashells and canvas paintings to playful clay
                  crafts and handmade keepsakes, Koastal Art Club brings
                  creative experiences to a coastal setting.
                </p>
                <p>
                  You don&apos;t need to be an artist. Our workshops are
                  beginner-friendly, and all materials are included. Simply
                  bring your imagination and enjoy the experience.
                </p>
              </div>

              <div className="mt-6 sm:mt-8">
                <button
                  type="button"
                  onClick={onDiscoverWorkshops}
                  className="inline-flex items-center justify-center gap-2 sm:gap-2.5 rounded-[4px] bg-[#10483D] px-5 sm:px-7 py-2.5 sm:py-3.5 text-[14px] sm:text-[15px] font-medium text-[#FFF9EF] hover:bg-[#123B32] active:scale-[0.98] transition-all cursor-pointer shadow-[0_8px_20px_-10px_rgba(16,72,61,0.55)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D]"
                >
                  <span>Discover Our Workshops</span>
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
