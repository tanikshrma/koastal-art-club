'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, Calendar, Clock, MapPin, Phone } from 'lucide-react';
import { BRAND, WORKSHOP_SCHEDULE } from '@/data/koastal';
import { MustardBrushUnderline } from './CoastalIcons';

interface UpcomingExperiencesProps {
  onBookSpot: () => void;
}

export default function UpcomingExperiences({
  onBookSpot,
}: UpcomingExperiencesProps) {
  return (
    <section
      id="schedule"
      aria-labelledby="schedule-heading"
      className="relative overflow-hidden paper-texture py-6 sm:py-8 lg:py-10 scroll-mt-20"
    >
      <div className="relative mx-auto w-full min-h-[475px] sm:min-h-[505px] lg:min-h-[510px] xl:min-h-[540px] flex items-start lg:items-center overflow-hidden">
        {/* Mobile & Tablet Full-Bleed Sunlit Sand & Hand-Painted Shells Below Brushstroke */}
        <div className="lg:hidden absolute inset-x-0 bottom-0 top-10 sm:top-8 overflow-hidden pointer-events-none select-none">
          <Image
            src="/images/hero/hero-1.jpg"
            alt="Sunlit Goa beach sand with five hand-painted coastal scallop shells under palm shadows"
            fill
            quality={95}
            sizes="100vw"
            referrerPolicy="no-referrer"
            className="object-cover object-[78%_bottom]"
          />
          {/* Soft cream blend along top edge so sand eases naturally out of page background */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-20"
            style={{
              background:
                'linear-gradient(180deg, #F8F1E6 0%, rgba(248,241,230,0.68) 46%, rgba(248,241,230,0) 100%)',
            }}
          />
          {/* Subtle bottom edge blend into paper background */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-7"
            style={{
              background:
                'linear-gradient(to top, #F8F1E6 0%, rgba(248,241,230,0) 100%)',
            }}
          />
        </div>

        {/* Desktop Right-Side Sunlit Beach & Hand-Painted Shells Panorama with Organic Wavy Cream Mask */}
        <div className="hidden lg:block absolute inset-y-3 right-0 w-[68%] overflow-hidden">
          <div className="absolute -inset-y-[6%] inset-x-0 parallax-banner-img">
            <Image
              src="/images/hero/hero-1.jpg"
              alt="Sunlit Goa beach sand with five hand-painted coastal scallop shells under palm shadows"
              fill
              quality={95}
              sizes="(min-width: 1024px) 68vw, 100vw"
              referrerPolicy="no-referrer"
              className="object-cover object-right"
            />
          </div>

          {/* Subtle golden coastal sun warmth on upper-right bay */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 55% 45% at 88% 22%, rgba(255, 241, 212, 0.24) 0%, transparent 70%)',
            }}
          />

          {/* Soft cream feathering on the left side of the panorama where brush bristles meet sky & sea */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-[34%]"
            style={{
              background:
                'linear-gradient(90deg, #F8F1E6 0%, rgba(248,241,230,0.88) 28%, rgba(248,241,230,0.3) 64%, rgba(248,241,230,0) 100%)',
            }}
          />

          {/* Organic Painterly Top Cream Edge Over Panorama */}
          <svg
            viewBox="0 0 1000 60"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 -top-[1px] h-10 xl:h-12 w-full"
            aria-hidden="true"
          >
            <path
              d="M0 0 H1000 V8 C920 4, 830 10, 740 16 C640 22, 545 32, 440 36 C330 40, 235 30, 140 34 C72 37, 28 32, 0 28 Z"
              fill="#F8F1E6"
            />
          </svg>

          {/* Organic Painterly Bottom Cream Edge Over Panorama */}
          <svg
            viewBox="0 0 1000 60"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 -bottom-[1px] h-10 xl:h-12 w-full"
            aria-hidden="true"
          >
            <path
              d="M0 60 H1000 V46 C915 52, 825 48, 725 42 C615 36, 515 44, 410 38 C305 32, 200 22, 100 28 C48 31, 18 26, 0 24 Z"
              fill="#F8F1E6"
            />
          </svg>
        </div>

        {/* Main Content Container */}
        <div className="relative z-20 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-14 xl:px-[70px] pt-4 sm:pt-5 lg:pt-4 pb-36 sm:pb-44 lg:pb-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Left Copy Column With Perfectly Aligned Deep Teal Brushstroke Background */}
            <div className="lg:col-span-6 relative pt-14 pb-14 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-16">
              {/* Mobile & Tablet Deep Teal Brushstroke Wrapping the Copy Block */}
              <div
                className="teal-brush-reveal lg:hidden pointer-events-none select-none absolute -top-4 -bottom-3 -left-10 -right-10 sm:-left-12 sm:-right-8 z-0"
                aria-hidden="true"
              >
                <Image
                  src="/images/Deep Teal Textured Brushstroke.png"
                  alt=""
                  fill
                  sizes="100vw"
                  referrerPolicy="no-referrer"
                  className="object-fill"
                />
              </div>

              {/* Desktop Deep Teal Brushstroke Spanning Past the Left Viewport & Bristling Over Coastline */}
              <div
                className="teal-brush-reveal hidden lg:block pointer-events-none select-none absolute -top-4 -bottom-3 -left-28 xl:-left-36 2xl:-left-44 -right-28 xl:-right-36 z-0"
                aria-hidden="true"
              >
                <Image
                  src="/images/Deep Teal Textured Brushstroke.png"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 68vw, 100vw"
                  referrerPolicy="no-referrer"
                  className="object-fill"
                />
              </div>

              <div className="relative z-10 reveal-section max-w-[520px]">
                <p className="text-[10.5px] sm:text-[12px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#F2B488]">
                  MAKE TIME FOR CREATIVITY
                </p>

                <h2
                  id="schedule-heading"
                  className="relative mt-2.5 sm:mt-3 font-serif text-[clamp(2rem,7.8vw,3.05rem)] sm:text-[clamp(2.45rem,3.9vw,3.6rem)] font-normal leading-[1.06] tracking-[-0.01em] text-[#FFF9EF] text-balance drop-shadow-[0_2px_10px_rgba(8,36,30,0.28)]"
                >
                  Your Creative
                  <br />
                  <span className="relative inline-block pb-1.5 sm:pb-2">
                    Beachside Escape.
                    <span className="pointer-events-none absolute -bottom-0.5 left-0 right-0">
                      <MustardBrushUnderline className="w-full h-2.5 sm:h-3" />
                    </span>
                  </span>
                  <span
                    className="pointer-events-none select-none hidden sm:inline-block absolute -right-10 lg:-right-12 -top-3 w-12 lg:w-14"
                    aria-hidden="true"
                  >
                    <Image
                      src="/images/Teal Burst Accent Marks.png"
                      alt=""
                      width={84}
                      height={56}
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-contain brightness-0 invert opacity-85"
                    />
                  </span>
                </h2>

                <p className="mt-3 sm:mt-3.5 max-w-[340px] sm:max-w-[440px] text-[13.5px] sm:text-[15.5px] lg:text-[16px] leading-[1.58] sm:leading-[1.66] text-[#FFF9EF]/95">
                  Make your Wednesdays and Saturdays a little more colourful
                  with hands-on art experiences by the beach.
                </p>

                {/* Workshop Schedule & Venue Details */}
                <dl className="mt-4 sm:mt-5 space-y-2 border-t border-[#FFF9EF]/20 pt-3.5 text-[12.5px] sm:text-[14px] text-[#FFF9EF]">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                    <div className="inline-flex items-center gap-2 font-medium">
                      <Calendar
                        className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#F2B488]"
                        aria-hidden="true"
                      />
                      <dt className="sr-only">Workshop days</dt>
                      <dd>{WORKSHOP_SCHEDULE.days}</dd>
                    </div>
                    <div className="inline-flex items-center gap-1.5 font-medium">
                      <Clock
                        className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#F2B488]"
                        aria-hidden="true"
                      />
                      <dt className="sr-only">Workshop timings</dt>
                      <dd>{WORKSHOP_SCHEDULE.time}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 text-[#FFF9EF]/95">
                    <MapPin
                      className="mt-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#F2B488]"
                      aria-hidden="true"
                    />
                    <dt className="sr-only">Workshop venue</dt>
                    <dd>{WORKSHOP_SCHEDULE.venue}</dd>
                  </div>
                </dl>

                {/* Supporting Micro-Highlights */}
                <p className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10.5px] sm:text-[11.5px] font-medium tracking-[0.09em] uppercase text-[#FFF9EF]/85">
                  <span>{WORKSHOP_SCHEDULE.experience}</span>
                  <span className="text-[#F2B488]" aria-hidden="true">
                    &bull;
                  </span>
                  <span>{WORKSHOP_SCHEDULE.materials}</span>
                </p>

                <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={onBookSpot}
                    className="group inline-flex items-center justify-center gap-2 sm:gap-2.5 rounded-[4px] border border-[#FFF9EF]/75 bg-[#F8F1E6] px-4 min-[375px]:px-5 sm:px-6 py-2.5 sm:py-3 text-[12.5px] min-[375px]:text-[13.5px] sm:text-[15px] font-semibold text-[#10483D] hover:bg-[#FFF9EF] hover:border-[#BC6632] active:scale-[0.98] transition-all cursor-pointer shadow-[0_12px_26px_-10px_rgba(8,32,26,0.5)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF9EF]"
                  >
                    <span>Book Your Spot</span>
                    <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#BC6632] transition-transform duration-300 group-hover:translate-x-1" />
                  </button>

                  <a
                    href={BRAND.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-[4px] border border-[#FFF9EF]/55 bg-[#10483D]/55 px-4 sm:px-5 py-2.5 sm:py-3 text-[12.5px] min-[375px]:text-[13.5px] sm:text-[14.5px] font-medium text-[#FFF9EF] hover:bg-[#FFF9EF]/18 hover:border-[#FFF9EF] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF9EF]"
                  >
                    <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#F2B488]" aria-hidden="true" />
                    <span>Call for Details</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
