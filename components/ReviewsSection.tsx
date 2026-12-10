import React from 'react';
import { Quote } from 'lucide-react';
import { REVIEWS, type ReviewItem } from '@/data/koastal';
import { MustardBrushUnderline } from './CoastalIcons';

interface ReviewsSectionProps {
  reviews?: ReviewItem[];
}

export default function ReviewsSection({
  reviews = REVIEWS,
}: ReviewsSectionProps) {
  // Remain hidden on the public website until genuine participant reviews are added.
  if (!reviews || reviews.length === 0) {
    return null;
  }

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="relative overflow-hidden paper-texture py-12 sm:py-16 lg:py-20 border-t border-[#D8C5A8]/65 scroll-mt-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14 xl:px-[70px]">
        {/* Minimal Centred Heading */}
        <div className="mx-auto max-w-[680px] text-center reveal-section">
          <p className="text-[10.5px] sm:text-[12px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#BC6632]">
            PARTICIPANT REFLECTIONS
          </p>

          <h2
            id="reviews-heading"
            className="mt-2.5 sm:mt-3 font-serif text-[clamp(1.9rem,7vw,2.85rem)] sm:text-[clamp(2.2rem,3.4vw,3.1rem)] font-normal leading-[1.08] tracking-[-0.01em] text-[#10483D] text-balance"
          >
            Kind{' '}
            <span className="relative inline-block pb-1.5 sm:pb-2">
              Words.
              <span className="pointer-events-none absolute -bottom-0.5 left-0 right-0">
                <MustardBrushUnderline className="w-full h-2.5 sm:h-3" />
              </span>
            </span>
          </h2>
        </div>

        {/* Compact Coastal Quote Cards */}
        <div className="mt-9 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-[4px] border border-[#D8C5A8]/85 bg-[#FFF9EF]/75 p-5 sm:p-6 shadow-[0_10px_24px_-16px_rgba(16,72,61,0.22)]"
            >
              <div>
                <Quote
                  className="h-4.5 w-4.5 text-[#BC6632]/75 stroke-[1.6]"
                  aria-hidden="true"
                />
                <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-[1.64] text-[#252525]/90">
                  {review.reviewText}
                </p>
              </div>

              <footer className="mt-4 pt-3 border-t border-[#D8C5A8]/60">
                <p className="font-serif italic text-[17px] sm:text-[18px] text-[#10483D]">
                  &mdash; {review.participantName}
                </p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
