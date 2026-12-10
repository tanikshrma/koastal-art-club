'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, MessageCircle, Palette } from 'lucide-react';
import {
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
  type WorkshopItem,
} from '@/data/koastal';

interface WorkshopCardProps {
  workshop: WorkshopItem;
  onSelect: (workshop: WorkshopItem) => void;
  tabIndex?: number;
}

export default function WorkshopCard({
  workshop,
  onSelect,
  tabIndex = 0,
}: WorkshopCardProps) {
  const whatsappHref = buildWhatsAppUrl(
    WHATSAPP_MESSAGES.forWorkshop(workshop.title)
  );

  return (
    <article className="workshop-card-item group h-full w-full">
      <div className="stamp-card-surface flex h-full w-full flex-col p-2.5 sm:p-3.5 lg:p-4">
        {/* Clickable Preview Area Opening Full Workshop Details */}
        <button
          type="button"
          tabIndex={tabIndex}
          onClick={() => onSelect(workshop)}
          className="flex flex-1 flex-col text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D] rounded-[3px]"
          aria-label={`View details for ${workshop.title} workshop`}
        >
          {/* Framed Upper Photograph Inside Stamp Margin */}
          <div className="relative aspect-square w-full overflow-hidden rounded-[4px] bg-[#E7D8BE]">
            {workshop.image ? (
              <Image
                src={workshop.image}
                alt={workshop.imageAlt || workshop.title}
                fill
                sizes="(min-width: 1280px) 22vw, (min-width: 768px) 32vw, 48vw"
                referrerPolicy="no-referrer"
                className={`object-cover ${workshop.imageObjectPosition ?? 'object-center'} transition-transform duration-500 ease-out group-hover:scale-105`}
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center border border-[#D8C5A8]/65 bg-[#F2E7D5]/80 p-4 text-center">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#BC6632]/35 bg-[#FFF9EF]/80 text-[#BC6632]">
                  <Palette className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
                </span>
                <span className="mt-2.5 font-serif italic text-[16px] leading-[1.2] text-[#10483D]">
                  {workshop.title}
                </span>
                <span className="mt-1 text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#252525]/55">
                  Photo Coming Soon
                </span>
              </div>
            )}
          </div>

          {/* Warm Cream Stamp Body */}
          <div className="flex flex-1 flex-col pt-2.5 sm:pt-3.5 pb-2 px-0.5 w-full">
            <div className="flex items-start justify-between gap-1.5 sm:gap-2">
              <h3 className="font-serif text-[15px] min-[400px]:text-[16px] sm:text-[18.5px] xl:text-[18.5px] font-normal leading-[1.15] text-[#10483D]">
                {workshop.title}
              </h3>

              <span
                className="mt-0.5 flex h-6 w-6 min-[400px]:h-7 min-[400px]:w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#BC6632] bg-transparent text-[#BC6632] transition-all duration-300 ease-out group-hover:border-[#10483D] group-hover:text-[#10483D]"
                aria-hidden="true"
              >
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 stroke-[2] transition-transform duration-300 ease-out group-hover:translate-x-0.5" />
              </span>
            </div>

            <p className="mt-1.5 sm:mt-2 text-[11.5px] min-[400px]:text-[12px] sm:text-[13.5px] leading-[1.45] sm:leading-[1.52] text-[#252525]/85">
              {workshop.description}
            </p>
          </div>
        </button>

        {/* Direct Per-Workshop WhatsApp Enquiry Action (Sibling, Never Nested Inside Button) */}
        <div className="mt-auto border-t border-[#D8C5A8]/65 pt-2 sm:pt-2.5 px-0.5 flex items-center justify-between gap-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={tabIndex}
            className="inline-flex items-center gap-1.5 text-[11.5px] sm:text-[12.5px] font-semibold text-[#10483D] hover:text-[#BC6632] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D] rounded-[3px]"
            aria-label={`Enquire now on WhatsApp about ${workshop.title}`}
          >
            <MessageCircle
              className="h-3.5 w-3.5 shrink-0 text-[#BC6632]"
              aria-hidden="true"
            />
            <span>Enquire Now</span>
          </a>

          <button
            type="button"
            tabIndex={tabIndex}
            onClick={() => onSelect(workshop)}
            className="text-[11px] sm:text-[12px] font-medium text-[#252525]/65 hover:text-[#10483D] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D] rounded-[3px]"
          >
            Details
          </button>
        </div>
      </div>
    </article>
  );
}
