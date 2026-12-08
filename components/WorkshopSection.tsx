'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { WORKSHOPS, type WorkshopItem } from '@/data/koastal';
import { MustardBrushUnderline } from './CoastalIcons';
import WorkshopCard from './WorkshopCard';

interface WorkshopSectionProps {
  onSelectWorkshop: (workshop: WorkshopItem) => void;
  onBookSpot: () => void;
}

export default function WorkshopSection({
  onSelectWorkshop,
  onBookSpot,
}: WorkshopSectionProps) {
  return (
    <section
      id="workshops"
      className="relative paper-texture py-12 sm:py-18 lg:py-[100px] scroll-mt-20 overflow-hidden"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-14 xl:px-[70px]">
        {/* Centred Heading Layout */}
        <div className="mx-auto max-w-[820px] text-center reveal-section">
          <p className="text-[10.5px] sm:text-[12px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#BC6632]">
            FIND YOUR CREATIVE ESCAPE
          </p>

          <h2 className="mt-2.5 sm:mt-3.5 font-serif text-[clamp(2.05rem,7.8vw,3.1rem)] sm:text-[clamp(2.45rem,4vw,3.65rem)] font-normal leading-[1.08] tracking-[-0.01em] text-[#10483D] text-balance">
            Pick Your{' '}
            <span className="relative inline-block pb-1.5 sm:pb-2">
              Creative Play.
              <span className="pointer-events-none absolute -bottom-0.5 left-0 right-0">
                <MustardBrushUnderline className="w-full h-2.5 sm:h-3" />
              </span>
            </span>
          </h2>

          <p className="mx-auto mt-3 sm:mt-4 max-w-[640px] text-[13.5px] sm:text-[16px] lg:text-[17px] leading-[1.58] sm:leading-[1.65] text-[#252525]/88">
            Explore a colourful collection of hands-on creative activities and
            find something that inspires you.
          </p>
        </div>

        {/* Mobile & Tablet: Clean 2-Column Stamp Card Grid (7th Card Centred Elegantly on 2-Col Mobile) */}
        <div
          className="lg:hidden reveal-section mt-8 sm:mt-10 grid grid-cols-2 md:grid-cols-3 gap-3 min-[400px]:gap-3.5 sm:gap-5"
          aria-label="Workshop offerings"
        >
          {WORKSHOPS.map((workshop) => (
            <div
              key={workshop.id}
              className="h-full last:col-span-2 last:max-w-[68%] last:mx-auto last:w-full md:last:col-span-1 md:last:max-w-none"
            >
              <WorkshopCard workshop={workshop} onSelect={onSelectWorkshop} />
            </div>
          ))}
        </div>

        {/* Desktop (lg+): 4-Card Visible Seamless Infinite Scroll Workshop Carousel */}
        <div
          className="hidden lg:block workshop-marquee-viewport reveal-section relative mt-12 overflow-hidden py-5 -my-5"
          aria-label="Workshops infinite scrolling showcase"
        >
          {/* Soft cream paper edge fades */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-12"
            style={{
              background:
                'linear-gradient(90deg, #F8F1E6 0%, rgba(248,241,230,0) 100%)',
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-12"
            style={{
              background:
                'linear-gradient(270deg, #F8F1E6 0%, rgba(248,241,230,0) 100%)',
            }}
            aria-hidden="true"
          />

          {/* Seamless 2x Track: 4 cards visible comfortably across desktop width */}
          <div className="workshop-marquee-track py-2">
            {[0, 1].map((copyIndex) => (
              <div
                key={copyIndex}
                className="flex shrink-0 items-stretch gap-6 pr-6"
                aria-hidden={copyIndex === 1}
              >
                {WORKSHOPS.map((workshop) => (
                  <div
                    key={`${copyIndex}-${workshop.id}`}
                    className="w-[276px] xl:w-[292px] shrink-0"
                  >
                    <WorkshopCard
                      workshop={workshop}
                      onSelect={onSelectWorkshop}
                      tabIndex={copyIndex === 1 ? -1 : 0}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Closing Copy & Centred CTA Below Cards */}
        <div className="mt-9 sm:mt-14 text-center">
          <p className="font-serif italic text-[20px] sm:text-[24px] leading-[1.3] text-[#10483D]">
            And so much more!
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onBookSpot}
              className="inline-flex items-center justify-center gap-2 sm:gap-2.5 rounded-[4px] bg-[#10483D] px-6 sm:px-7 py-2.5 sm:py-3.5 text-[13.5px] sm:text-[15px] font-medium text-[#FFF9EF] hover:bg-[#123B32] active:scale-[0.98] transition-all cursor-pointer shadow-[0_8px_20px_-10px_rgba(16,72,61,0.55)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D]"
            >
              <span>Book Your Spot</span>
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>

            <button
              type="button"
              onClick={() => onSelectWorkshop(WORKSHOPS[0])}
              className="inline-flex items-center justify-center gap-2 rounded-[4px] border border-[#10483D]/55 bg-[#FFF9EF]/85 px-5 sm:px-6 py-2.5 sm:py-3.5 text-[13.5px] sm:text-[15px] font-medium text-[#10483D] hover:bg-[#10483D] hover:text-[#FFF9EF] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D]"
            >
              <span>Explore Workshop Details</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
