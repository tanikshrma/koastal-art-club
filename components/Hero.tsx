'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, Calendar, Flower2 } from 'lucide-react';
import { WORKSHOP_SCHEDULE } from '@/data/koastal';
import { MustardBrushUnderline } from './CoastalIcons';

interface HeroProps {
  onBookSpot: () => void;
  onExploreWorkshops: () => void;
}

export default function Hero({
  onBookSpot,
  onExploreWorkshops,
}: HeroProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden min-h-[calc(100svh-66px)] sm:min-h-[calc(100svh-74px)] lg:min-h-[calc(100vh-86px)] flex items-start lg:items-center"
    >
      {/* Mobile & Tablet Dedicated Portrait Hero Artwork (public/images/Mobile hero.png) */}
      <div className="lg:hidden pointer-events-none absolute inset-0 select-none hero-image-reveal">
        <Image
          src="/images/Mobile hero.png"
          alt="Sunlit Goa beach sand with colourful hand-painted seashells, paintbrushes in a glass jar, bright paint pots, and coastal starfish along the shoreline"
          fill
          loading="eager"
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-bottom"
        />

        {/* Subtle Top Warm Beige Wash Matching Desktop Feel Over Upper Sand */}
        <div
          className="absolute inset-x-0 top-0 h-[58%]"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(180deg, rgba(248, 241, 230, 0.72) 0%, rgba(245, 234, 216, 0.48) 62%, rgba(245, 234, 216, 0) 100%)',
          }}
        />

        {/* Subtle Bottom Edge Merge Into Shared Paper Canvas (#F8F1E6) */}
        <div
          className="absolute inset-x-0 bottom-0 h-5"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(to top, #F8F1E6 0%, rgba(248, 241, 230, 0) 100%)',
          }}
        />
      </div>

      {/* Desktop Full-Bleed Panoramic Hero Artwork (Sunlit Beach Fans and Shells.png) */}
      <div className="hidden lg:block pointer-events-none absolute inset-0 select-none hero-image-reveal">
        <div className="absolute -top-[8%] inset-x-0 bottom-0 hero-parallax-img">
          <Image
            src="/images/hero/sunlit-beach.png"
            alt="Sunlit Goa beach sand under palm shadows with colourful hand-painted scallop shells, paintbrushes in a glass jar, bright paint pots, and a coastal starfish"
            fill
            loading="eager"
            quality={95}
            sizes="100vw"
            referrerPolicy="no-referrer"
            className="object-cover object-right-bottom"
          />
        </div>

        {/* Subtle Left-Side Warm Beige Gradient Behind Hero Copy on All Desktop Widths */}
        <div
          className="absolute inset-y-0 left-0 w-[50%] xl:w-[46%]"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(90deg, rgba(248, 241, 230, 0.72) 0%, rgba(245, 234, 216, 0.48) 54%, rgba(245, 234, 216, 0) 100%)',
          }}
        />

        {/* Seamless Bottom Edge Blend Into Shared Paper Canvas (#F8F1E6) */}
        <div
          className="absolute inset-x-0 bottom-0 h-10"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(to top, #F8F1E6 0%, rgba(248, 241, 230, 0.65) 42%, rgba(248, 241, 230, 0) 100%)',
          }}
        />
      </div>

      {/* Main Content Container (Same Clean Desktop Typographic Format Adapted Properly for Mobile Over Mobile hero.png) */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-8 lg:px-14 xl:px-[76px] pt-7 pb-[48vw] min-[400px]:pb-[46vw] sm:pt-11 sm:pb-[38vw] lg:py-16 xl:py-20">
        <div className="mx-auto w-full max-w-[540px] text-center lg:mx-0 lg:w-[54%] xl:w-[50%] lg:max-w-[650px] lg:text-left">
          {/* Collaboration Eyebrow — Same Style as CREATIVITY MEETS THE COAST */}
          <p className="hero-stagger text-[10.5px] sm:text-[12px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#BC6632] leading-[1.5]">
            <span className="inline-block">KOASTAL ART CLUB</span>
            <span className="mx-1.5 sm:mx-2 text-[#10483D]" aria-hidden="true">
              &times;
            </span>
            <span className="inline-block">YAZU GOA</span>
            <span className="mx-1.5 sm:mx-2 text-[#10483D]" aria-hidden="true">
              &times;
            </span>
            <br className="lg:hidden" />
            <span className="inline-block">MARQUIS BEACH RESORT</span>
          </p>

          {/* Main Display Headline — Unified Desktop & Mobile Brush Underline Under Art Lovers. */}
          <h1 className="hero-stagger mt-2.5 sm:mt-3.5 font-serif text-[clamp(2.45rem,10.8vw,3.55rem)] sm:text-[clamp(3.15rem,5.8vw,4.35rem)] lg:text-[clamp(3.3rem,5.2vw,5.15rem)] font-normal leading-[1.02] tracking-[-0.01em] text-[#10483D]">
            A Happy Place
            <br />
            for{' '}
            <span className="relative inline-block pb-1.5 sm:pb-2.5">
              Art Lovers.
              <span className="pointer-events-none absolute -bottom-0.5 left-0 right-0">
                <MustardBrushUnderline className="w-full h-2.5 sm:h-3" />
              </span>
            </span>
          </h1>

          {/* Supporting Headline in Warm Coastal Terracotta (Single Clean Line Like Desktop) */}
          <p className="hero-stagger mt-2.5 sm:mt-4 font-serif text-[clamp(1.25rem,5.5vw,2rem)] sm:text-[clamp(1.8rem,3.4vw,2.35rem)] lg:text-[clamp(1.8rem,2.6vw,2.35rem)] font-normal leading-[1.15] tracking-[-0.01em] text-[#BC6632] whitespace-nowrap">
            Creative Workshops at the Beach!
          </p>

          {/* Body Subcopy */}
          <p className="hero-stagger mx-auto lg:mx-0 mt-2 sm:mt-3 max-w-[460px] text-[14.5px] sm:text-[17px] leading-[1.6] sm:leading-[1.65] text-[#252525]/90">
            Bring your imagination. We&apos;ll bring the fun!
          </p>

          {/* Two-Column Schedule & Inclusion Highlights Row (Consistent Across Mobile & Desktop) */}
          <div className="hero-stagger mx-auto lg:mx-0 mt-5 sm:mt-7 grid max-w-[390px] sm:max-w-[460px] lg:max-w-none grid-cols-2 lg:flex items-center text-left">
            {/* Schedule Column */}
            <div className="flex items-center justify-center lg:justify-start gap-2 min-[390px]:gap-2.5 sm:gap-3 pr-2.5 min-[390px]:pr-3.5 sm:pr-7">
              <Calendar
                className="h-5 w-5 sm:h-6.5 sm:w-6.5 shrink-0 text-[#BC6632] stroke-[1.65]"
                aria-hidden="true"
              />
              <div className="text-[11.5px] min-[375px]:text-[12.5px] sm:text-[14.5px] font-medium leading-[1.32] sm:leading-[1.35] text-[#10483D]">
                <span className="block">{WORKSHOP_SCHEDULE.days}</span>
                <span className="block">{WORKSHOP_SCHEDULE.time}</span>
              </div>
            </div>

            {/* Vertical Divider + Beginner & Materials Column */}
            <div className="flex items-center justify-center lg:justify-start gap-2 min-[390px]:gap-2.5 sm:gap-3 border-l border-[#BC6632]/45 pl-2.5 min-[390px]:pl-3.5 sm:pl-7">
              <Flower2
                className="h-5 w-5 sm:h-6.5 sm:w-6.5 shrink-0 text-[#BC6632] stroke-[1.65]"
                aria-hidden="true"
              />
              <div className="text-[11.5px] min-[375px]:text-[12.5px] sm:text-[14.5px] font-medium leading-[1.32] sm:leading-[1.35] text-[#10483D]">
                <span className="block">{WORKSHOP_SCHEDULE.experience}</span>
                <span className="block">{WORKSHOP_SCHEDULE.materials}</span>
              </div>
            </div>
          </div>

          {/* CTA Buttons — Consistent 4px Radius Side-by-Side Across Mobile & Desktop */}
          <div className="hero-stagger mx-auto lg:mx-0 mt-5 sm:mt-8 grid max-w-[380px] sm:max-w-none grid-cols-2 sm:flex sm:flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-4">
            <button
              type="button"
              onClick={onBookSpot}
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-1.5 sm:gap-2.5 rounded-[4px] bg-[#10483D] px-3 min-[375px]:px-4 sm:px-7 py-2.5 sm:py-3.5 text-[12.5px] min-[375px]:text-[13.5px] sm:text-[15px] font-medium text-[#FFF9EF] hover:bg-[#123B32] active:scale-[0.98] transition-all cursor-pointer shadow-[0_12px_24px_-10px_rgba(16,72,61,0.55)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D]"
            >
              <span>Book Your Spot</span>
              <ArrowRight
                className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={onExploreWorkshops}
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-[4px] border border-[#10483D]/60 bg-[#FFF9EF]/65 backdrop-blur-[2px] px-3 min-[375px]:px-4 sm:px-7 py-2.5 sm:py-3.5 text-[12.5px] min-[375px]:text-[13.5px] sm:text-[15px] font-medium text-[#10483D] hover:bg-[#10483D] hover:text-[#FFF9EF] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D]"
            >
              Explore Workshops
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
