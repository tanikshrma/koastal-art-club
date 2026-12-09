'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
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
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dragStateRef = useRef({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
    hasDragged: false,
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const updateScrollState = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const { scrollLeft, scrollWidth, clientWidth } = container;
    setCanScrollPrev(scrollLeft > 8);
    setCanScrollNext(scrollLeft + clientWidth < scrollWidth - 8);
  }, []);

  useEffect(() => {
    updateScrollState();
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleResize = () => updateScrollState();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [updateScrollState]);

  const scrollByCard = useCallback((direction: 'prev' | 'next') => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const firstCard = cardRefs.current[0];
    const gap = window.innerWidth >= 1024 ? 24 : window.innerWidth >= 640 ? 20 : 14;
    const step = firstCard ? firstCard.offsetWidth + gap : 300;

    container.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' || e.button !== 0) return;
    const container = scrollContainerRef.current;
    if (!container) return;

    dragStateRef.current = {
      isDown: true,
      startX: e.clientX,
      scrollLeft: container.scrollLeft,
      hasDragged: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    const container = scrollContainerRef.current;
    if (!state.isDown || !container) return;

    const deltaX = e.clientX - state.startX;
    if (Math.abs(deltaX) > 6 && !state.hasDragged) {
      state.hasDragged = true;
      setIsDragging(true);
    }
    if (state.hasDragged) {
      container.scrollLeft = state.scrollLeft - deltaX;
    }
  };

  const handlePointerUpOrLeave = () => {
    dragStateRef.current.isDown = false;
    setIsDragging(false);
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragStateRef.current.hasDragged) {
      e.preventDefault();
      e.stopPropagation();
      dragStateRef.current.hasDragged = false;
    }
  };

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

        {/* Horizontal Card Scroll Showcase (Touch Swipe, Mouse Drag & Side Arrow Controls) */}
        <div className="reveal-section relative mt-8 sm:mt-10 lg:mt-12">
          {/* Left-Center Arrow Button with Blurred Backdrop */}
          <button
            type="button"
            onClick={() => scrollByCard('prev')}
            disabled={!canScrollPrev}
            aria-label="Scroll to previous workshop"
            className="absolute left-2 sm:-left-3 lg:-left-5 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#10483D]/25 bg-[#FFF9EF]/70 backdrop-blur-md text-[#10483D] shadow-[0_8px_22px_-4px_rgba(16,72,61,0.24)] transition-all hover:bg-[#10483D]/90 hover:text-[#FFF9EF] hover:border-[#10483D] active:scale-95 disabled:opacity-40 disabled:pointer-events-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Right-Center Arrow Button with Blurred Backdrop */}
          <button
            type="button"
            onClick={() => scrollByCard('next')}
            disabled={!canScrollNext}
            aria-label="Scroll to next workshop"
            className="absolute right-2 sm:-right-3 lg:-right-5 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#10483D]/25 bg-[#FFF9EF]/70 backdrop-blur-md text-[#10483D] shadow-[0_8px_22px_-4px_rgba(16,72,61,0.24)] transition-all hover:bg-[#10483D]/90 hover:text-[#FFF9EF] hover:border-[#10483D] active:scale-95 disabled:opacity-40 disabled:pointer-events-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            ref={scrollContainerRef}
            onScroll={updateScrollState}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUpOrLeave}
            onPointerCancel={handlePointerUpOrLeave}
            onPointerLeave={handlePointerUpOrLeave}
            onDragStart={(e) => e.preventDefault()}
            onClickCapture={handleClickCapture}
            role="region"
            aria-label="Workshops card carousel"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') {
                e.preventDefault();
                scrollByCard('next');
              } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                scrollByCard('prev');
              }
            }}
            className={`no-scrollbar flex items-stretch gap-3.5 sm:gap-5 lg:gap-6 overflow-x-auto py-5 -my-5 px-1 select-none cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10483D] rounded-[6px] ${
              isDragging ? 'snap-none' : 'snap-x snap-mandatory'
            }`}
          >
            {WORKSHOPS.map((workshop, index) => (
              <div
                key={workshop.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className="w-[238px] min-[400px]:w-[254px] sm:w-[274px] lg:w-[282px] xl:w-[294px] shrink-0 snap-start"
              >
                <WorkshopCard
                  workshop={workshop}
                  onSelect={onSelectWorkshop}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Closing Copy & Centred CTA Below Cards */}
        <div className="mt-9 sm:mt-12 text-center">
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
