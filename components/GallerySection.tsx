'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { GALLERY_PHOTOS } from '@/data/koastal';
import { MustardBrushUnderline } from './CoastalIcons';

interface GallerySectionProps {
  onOpenLightbox: (index: number) => void;
}

export default function GallerySection({
  onOpenLightbox,
}: GallerySectionProps) {
  return (
    <section
      id="gallery"
      className="relative overflow-hidden paper-texture py-16 sm:py-20 lg:py-[104px] scroll-mt-20"
    >
      {/* Top-Left Tropical Palm Frond Illustration */}
      <div
        className="pointer-events-none select-none absolute -left-8 lg:-left-10 top-0 w-36 sm:w-48 md:w-56 lg:w-72 xl:w-[340px] rotate-[8deg] opacity-65 md:opacity-95"
        aria-hidden="true"
      >
        <Image
          src="/images/Arching Tropical Palm Frond Sketch.png"
          alt=""
          width={340}
          height={227}
          sizes="(min-width: 1280px) 340px, (min-width: 1024px) 288px, 224px"
          referrerPolicy="no-referrer"
          className="w-full h-auto object-contain"
        />
      </div>

      {/* Top-Right Hand-Drawn Teal Wave Lines */}
      <div
        className="pointer-events-none select-none hidden md:block absolute right-8 lg:right-16 top-16 w-32 lg:w-44 opacity-80 -rotate-12"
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

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14 xl:px-[70px]">
        {/* Centred Heading */}
        <div className="mx-auto max-w-[760px] text-center reveal-section">
          <p className="text-[10.5px] sm:text-[12px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#BC6632]">
            LITTLE MOMENTS, COLOURFUL MEMORIES
          </p>

          <h2 className="mt-2.5 sm:mt-3.5 font-serif text-[clamp(2.05rem,7.8vw,3.1rem)] sm:text-[clamp(2.45rem,4vw,3.65rem)] font-normal leading-[1.08] tracking-[-0.01em] text-[#10483D] text-balance">
            Creativity in{' '}
            <span className="relative inline-block pb-1.5 sm:pb-2">
              Every Frame.
              <span className="pointer-events-none absolute -bottom-0.5 left-0 right-0">
                <MustardBrushUnderline className="w-full h-2.5 sm:h-3" />
              </span>
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-[660px] text-[15.5px] sm:text-[17px] leading-[1.68] text-[#252525]/88">
            A glimpse into the colourful world of Koastal Art Club, from
            handmade creations to joyful workshop moments.
          </p>
        </div>

        {/* Featured Group Polaroid Row (IMG_4902 & IMG_4906) */}
        <div className="mt-10 sm:mt-16 mx-auto max-w-[980px] grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 items-center">
          {GALLERY_PHOTOS.map((photo, index) => {
            if (!photo.featured) return null;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => onOpenLightbox(index)}
                className={`gallery-polaroid-stagger polaroid-card-sm group relative block w-full rounded-[4px] p-2.5 sm:p-3.5 pb-7 sm:pb-10 text-left cursor-pointer transition-all duration-300 hover:z-20 hover:rotate-0 hover:-translate-y-1.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10483D] ${photo.rotationClass}`}
                aria-label={`Open gallery photo: ${photo.alt}`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#E7D8BE]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 460px, (min-width: 640px) 46vw, 92vw"
                    referrerPolicy="no-referrer"
                    className={`object-cover ${photo.objectPositionClass ?? 'object-center'} transition-transform duration-500 group-hover:scale-105`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Participant & Workshop Moments Polaroid Row */}
        <div className="mt-7 sm:mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 lg:gap-5 items-center">
          {GALLERY_PHOTOS.map((photo, index) => {
            if (photo.featured) return null;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => onOpenLightbox(index)}
                className={`gallery-polaroid-stagger polaroid-card-sm group relative block w-full rounded-[4px] p-2 sm:p-2.5 pb-6 sm:pb-8 text-left cursor-pointer transition-all duration-300 hover:z-20 hover:rotate-0 hover:-translate-y-1.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10483D] ${photo.rotationClass}`}
                aria-label={`Open gallery photo: ${photo.alt}`}
              >
                <div
                  className={`relative w-full overflow-hidden rounded-[2px] bg-[#E7D8BE] ${
                    photo.aspect === 'landscape'
                      ? 'aspect-[4/3]'
                      : 'aspect-[3/4]'
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 16vw, (min-width: 768px) 31vw, 48vw"
                    referrerPolicy="no-referrer"
                    className={`object-cover ${photo.objectPositionClass ?? 'object-center'} transition-transform duration-500 group-hover:scale-105`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Explore Our Gallery CTA */}
        <div className="mt-12 sm:mt-14 text-center">
          <button
            type="button"
            onClick={() => onOpenLightbox(0)}
            className="inline-flex items-center justify-center gap-2.5 rounded-[4px] border border-[#10483D]/55 bg-[#FFF9EF]/85 px-7 py-3.5 text-[15px] font-medium text-[#10483D] hover:bg-[#10483D] hover:text-[#FFF9EF] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D]"
          >
            <span>Explore Our Gallery</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
