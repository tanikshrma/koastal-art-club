'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '@/data/koastal';

interface GalleryLightboxProps {
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export default function GalleryLightbox({
  activeIndex,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const total = GALLERY_PHOTOS.length;

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const isOpen = activeIndex !== null;

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const rafId = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });
    document.body.style.overflow = 'hidden';
    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = '';
      previousFocus?.focus?.();
    };
  }, [isOpen]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % total);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + total) % total);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, onClose, onNavigate, total]);

  if (activeIndex === null) return null;

  const current = GALLERY_PHOTOS[activeIndex];
  const handlePrev = () => onNavigate((activeIndex - 1 + total) % total);
  const handleNext = () => onNavigate((activeIndex + 1) % total);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Gallery Image Lightbox"
    >
      {/* Dark Coastal Backdrop */}
      <div
        className="absolute inset-0 bg-[#102E27]/85 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Lightbox Content */}
      <div className="relative z-10 flex w-full max-w-[820px] flex-col items-center">
        {/* Top Controls */}
        <div className="mb-4 flex w-full items-center justify-between text-[#FFF9EF]">
          <span className="text-[13.5px] font-medium tracking-[0.14em] uppercase opacity-85 tabular-nums">
            {activeIndex + 1} / {total}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#FFF9EF]/15 text-[#FFF9EF] hover:bg-[#FFF9EF]/25 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFF9EF]"
            aria-label="Close gallery lightbox"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Main Framed Polaroid Display */}
        <div className="relative flex w-full items-center justify-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={handlePrev}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] bg-[#F8F1E6] text-[#10483D] shadow-lg hover:bg-[#FFF9EF] active:scale-95 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFF9EF]"
            aria-label="Previous gallery photograph"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="polaroid-frame w-full max-w-[420px] rounded-[4px] p-3 sm:p-4 pb-6 sm:pb-7">
            <div className="relative w-full aspect-[3/4] overflow-hidden rounded-[2px] bg-[#E7D8BE]">
              {current.aspect === 'landscape' && (
                <Image
                  src={current.src}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 420px, 90vw"
                  referrerPolicy="no-referrer"
                  aria-hidden="true"
                  className="object-cover scale-125 blur-2xl opacity-80 pointer-events-none"
                />
              )}
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="(min-width: 768px) 420px, 90vw"
                referrerPolicy="no-referrer"
                className={
                  current.aspect === 'landscape'
                    ? 'object-contain object-center relative z-10'
                    : `object-cover ${current.objectPositionClass ?? 'object-center'}`
                }
              />
            </div>
            <p className="mt-4 min-h-[3.25rem] flex items-center justify-center text-center font-serif italic text-[19px] sm:text-[21px] text-[#10483D]">
              {current.caption}
            </p>
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] bg-[#F8F1E6] text-[#10483D] shadow-lg hover:bg-[#FFF9EF] active:scale-95 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFF9EF]"
            aria-label="Next gallery photograph"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Thumbnail Strip */}
        <div className="mt-5 w-full overflow-x-auto no-scrollbar py-1 px-2">
          <div className="mx-auto flex w-max items-center gap-2.5">
            {GALLERY_PHOTOS.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => onNavigate(idx)}
                className={`relative h-14 w-16 shrink-0 overflow-hidden rounded-[4px] border-2 transition-all cursor-pointer ${
                  idx === activeIndex
                    ? 'border-[#BC6632] scale-105 opacity-100'
                    : 'border-transparent opacity-60 hover:opacity-90'
                }`}
                aria-label={`View gallery photo ${idx + 1}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="64px"
                  referrerPolicy="no-referrer"
                  className={`object-cover ${photo.objectPositionClass ?? 'object-center'}`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
