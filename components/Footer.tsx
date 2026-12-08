'use client';

import React from 'react';
import Image from 'next/image';
import {
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  BRAND,
  buildWhatsAppUrl,
  NAV_ITEMS,
  WHATSAPP_MESSAGES,
  WORKSHOP_SCHEDULE,
} from '@/data/koastal';

interface FooterProps {
  onOpenEnquiry: (topic?: string) => void;
  onNavigateSection?: (sectionId: string) => void;
  onScrollTop?: () => void;
}

export default function Footer({
  onOpenEnquiry,
  onNavigateSection,
  onScrollTop,
}: FooterProps) {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  const scrollToTop = () => {
    if (onScrollTop) {
      onScrollTop();
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    if (onNavigateSection) {
      onNavigateSection(sectionId);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (sectionId === 'home') {
      scrollToTop();
    }
  };

  return (
    <footer className="relative overflow-hidden bg-[#F2E7D5] text-[#252525]">
      {/* Background Coastal Beach Hut & Palm Tree Sketch on Bottom Right (Mobile & Desktop) */}
      <div
        className="pointer-events-none select-none absolute -right-4 sm:-right-5 lg:-right-4 xl:right-0 bottom-0 z-0 w-[215px] sm:w-[255px] md:w-[290px] lg:w-[320px] xl:w-[380px] 2xl:w-[430px] opacity-[0.34] sm:opacity-[0.38] lg:opacity-[0.44] xl:opacity-[0.5] mix-blend-multiply"
        aria-hidden="true"
      >
        <Image
          src="/images/Sketchy Beach Hut with Surfboard and Palm Tree.png"
          alt=""
          width={430}
          height={287}
          sizes="(min-width: 1536px) 430px, (min-width: 1280px) 380px, (min-width: 1024px) 320px, (min-width: 640px) 255px, 215px"
          referrerPolicy="no-referrer"
          className="w-full h-auto object-contain"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14 xl:px-[70px] pt-12 sm:pt-14 lg:pt-16 pb-24 lg:pb-10">
        {/* Footer Grid: Logo & Tagline full-width on mobile, Explore + Let's Connect side-by-side in 1 row on mobile, 4 columns on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-5 sm:gap-x-8 gap-y-9 lg:gap-y-0 lg:gap-x-0 lg:pr-24 xl:pr-44 2xl:pr-56">
          {/* Column 1: Koastal Art Club Logo */}
          <div className="footer-col-stagger col-span-2 lg:col-span-4 lg:pr-6 lg:border-r lg:border-[#D8C5A8]/75 flex items-start">
            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center gap-2 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10483D] rounded-[4px]"
              aria-label="Scroll back to top of Koastal Art Club"
            >
              <div className="relative h-[50px] w-[50px] sm:h-[54px] sm:w-[54px] xl:h-[60px] xl:w-[60px] shrink-0 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/images/Koastal.png"
                  alt="Koastal Art Club logo"
                  fill
                  sizes="(min-width: 1280px) 60px, (min-width: 640px) 54px, 50px"
                  referrerPolicy="no-referrer"
                  className="object-contain"
                />
              </div>
              <span className="font-serif text-[17px] min-[390px]:text-[18.5px] sm:text-[20px] lg:text-[18.5px] xl:text-[20.5px] font-semibold leading-none tracking-[0.06em] text-[#10483D] whitespace-nowrap">
                KOASTAL ART CLUB
              </span>
            </button>
          </div>

          {/* Column 2: Tagline, Collaboration & Schedule */}
          <div className="footer-col-stagger col-span-2 lg:col-span-3 lg:px-6 lg:border-r lg:border-[#D8C5A8]/75 flex flex-col justify-between gap-3.5 sm:gap-4">
            <div>
              <p className="font-serif italic text-[20px] sm:text-[22px] leading-[1.35] text-[#10483D] max-w-[360px] lg:max-w-none">
                {BRAND.tagline}
              </p>
              <p className="mt-1.5 text-[13px] sm:text-[13.5px] leading-[1.52] text-[#252525]/82">
                {BRAND.collaborationLine}
              </p>
            </div>

            <div className="space-y-1.5 text-[13px] sm:text-[13.5px] font-medium text-[#252525]/88">
              <p className="flex items-start gap-2">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#BC6632]"
                  aria-hidden="true"
                />
                <span>{WORKSHOP_SCHEDULE.summary}</span>
              </p>
              <p className="flex items-start gap-2">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#10483D]"
                  aria-hidden="true"
                />
                <span>{BRAND.location}</span>
              </p>
            </div>
          </div>

          {/* Column 3: Explore (Left half of row on mobile) */}
          <div className="footer-col-stagger col-span-1 lg:col-span-2 lg:px-6 lg:border-r lg:border-[#D8C5A8]/75">
            <h3 className="font-serif text-[18px] sm:text-[19px] font-normal tracking-[0.01em] text-[#10483D]">
              Explore
            </h3>
            <ul className="mt-3 space-y-2 text-[13px] sm:text-[14px]">
              {NAV_ITEMS.map((item) => (
                <li key={item.sectionId}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.sectionId)}
                    className="text-[#252525]/85 hover:text-[#10483D] hover:underline underline-offset-4 decoration-[#BC6632]/70 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D] rounded-[4px]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Let's Connect (Right half of row on mobile) */}
          <div className="footer-col-stagger col-span-1 lg:col-span-3 lg:pl-6">
            <h3 className="font-serif text-[18px] sm:text-[19px] font-normal tracking-[0.01em] text-[#10483D]">
              Let&apos;s Connect
            </h3>
            <ul className="mt-3 space-y-2.5 text-[13px] sm:text-[14px]">
              <li>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-start sm:items-center gap-2 sm:gap-2.5 font-medium text-[#10483D] hover:text-[#BC6632] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D] rounded-[4px]"
                >
                  <Phone
                    className="h-4 w-4 mt-0.5 sm:mt-0 shrink-0 text-[#BC6632]"
                    aria-hidden="true"
                  />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start sm:items-center gap-2 sm:gap-2.5 text-left text-[#252525]/88 hover:text-[#10483D] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D] rounded-[4px]"
                >
                  <MessageCircle
                    className="h-4 w-4 mt-0.5 sm:mt-0 shrink-0 text-[#10483D]"
                    aria-hidden="true"
                  />
                  <span>WhatsApp Enquiry</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start sm:items-center gap-2 sm:gap-2.5 text-[#252525]/88 hover:text-[#10483D] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D] rounded-[4px]"
                >
                  <Instagram
                    className="h-4 w-4 mt-0.5 sm:mt-0 shrink-0 text-[#10483D]"
                    aria-hidden="true"
                  />
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenEnquiry('Private Creative Workshop')}
                  className="inline-flex items-start sm:items-center gap-2 sm:gap-2.5 text-left text-[#252525]/88 hover:text-[#10483D] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D] rounded-[4px]"
                >
                  <Mail
                    className="h-4 w-4 mt-0.5 sm:mt-0 shrink-0 text-[#10483D]"
                    aria-hidden="true"
                  />
                  <span>Private Workshops</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 sm:mt-12 pt-5 border-t border-[#D8C5A8]/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 sm:gap-4 text-[13px] sm:text-[13.5px] text-[#252525]/80">
          <p>{BRAND.copyright}</p>

          <p className="font-serif italic text-[16.5px] sm:text-[17px] text-[#10483D]">
            {BRAND.footerSignoff}
          </p>
        </div>
      </div>
    </footer>
  );
}
