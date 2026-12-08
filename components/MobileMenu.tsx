'use client';

import React, { useEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight, Instagram, MapPin, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Image from 'next/image';
import { BRAND, NAV_ITEMS } from '@/data/koastal';
import { MustardBrushUnderline } from './CoastalIcons';

interface MobileMenuProps {
  isOpen: boolean;
  activeSection: string;
  onClose: () => void;
  onNavigate: (href: string, sectionId: string) => void;
  onBookWorkshop: () => void;
}

export default function MobileMenu({
  isOpen,
  activeSection,
  onClose,
  onNavigate,
  onBookWorkshop,
}: MobileMenuProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const rafId = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          {/* Soft Coastal Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="absolute inset-0 bg-[#10382F]/50 backdrop-blur-[5px]"
            onClick={onClose}
          />

          {/* Editorial Slide-Over Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="relative ml-auto flex h-full w-[88vw] max-w-[360px] flex-col overflow-hidden paper-texture border-l border-[#D8C5A8]/90 shadow-[-20px_0_50px_-15px_rgba(16,56,47,0.35)]"
          >
            {/* Subtle Seafoam Ambient Wash & Golden Scallop Watermark */}
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden="true"
              style={{
                background:
                  'radial-gradient(ellipse 90% 45% at 100% 100%, rgba(40,109,101,0.11) 0%, rgba(248,241,230,0) 70%)',
              }}
            />
            <div
              className="pointer-events-none absolute -right-8 bottom-24 h-44 w-44 opacity-[0.09] select-none"
              aria-hidden="true"
            >
              <Image
                src="/images/Hand-Drawn Golden Scallop Shell.png"
                alt=""
                fill
                sizes="176px"
                referrerPolicy="no-referrer"
                className="object-contain"
              />
            </div>

            {/* Top Brand Bar */}
            <div className="relative z-10 flex items-center justify-between px-6 pt-5 pb-4 border-b border-[#D8C5A8]/70">
              <div className="flex items-center gap-2.5">
                <Image
                  src="/images/Koastal.png"
                  alt="Koastal Art Club logo"
                  width={46}
                  height={46}
                  referrerPolicy="no-referrer"
                  className="h-[46px] w-[46px] object-contain shrink-0"
                />
                <span className="font-sans text-[14.5px] font-bold leading-none tracking-[0.08em] text-[#10483D] whitespace-nowrap">
                  KOASTAL ART CLUB
                </span>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#10483D]/22 bg-[#FFF9EF]/90 text-[#10483D] shadow-[0_4px_12px_-6px_rgba(16,72,61,0.22)] hover:border-[#10483D]/50 hover:bg-[#F2E7D5] active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-[#10483D] transition-all cursor-pointer"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5 stroke-[2]" />
              </button>
            </div>

            {/* Editorial Navigation Links */}
            <div className="relative z-10 flex-1 overflow-y-auto px-6 py-6">
              <p className="mb-3.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#286D65]">
                Explore Koastal
              </p>

              <nav className="flex flex-col gap-1" aria-label="Mobile links">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeSection === item.sectionId;
                  return (
                    <motion.a
                      key={item.sectionId}
                      href={item.href}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: 0.06 + idx * 0.045,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.href, item.sectionId);
                        onClose();
                      }}
                      className={`group flex items-center justify-between rounded-[4px] px-3.5 py-3 transition-all ${
                        isActive
                          ? 'bg-[#F2E7D5]/95 border-l-[3px] border-[#BC6632] text-[#10483D] shadow-[0_4px_14px_-10px_rgba(16,72,61,0.28)]'
                          : 'border-l-[3px] border-transparent text-[#252525]/90 hover:bg-[#F2E7D5]/55 hover:text-[#10483D]'
                      }`}
                    >
                      <span className="relative font-serif text-[25px] leading-[1.12] font-normal tracking-[-0.01em]">
                        {item.label}
                        {isActive && (
                          <span
                            className="pointer-events-none absolute -bottom-1 left-0 w-full"
                            aria-hidden="true"
                          >
                            <MustardBrushUnderline className="w-[82%] h-2" />
                          </span>
                        )}
                      </span>

                      <ArrowRight
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isActive
                            ? 'text-[#10483D] translate-x-0'
                            : 'text-[#10483D]/40 -translate-x-1 group-hover:translate-x-0 group-hover:text-[#10483D]'
                        }`}
                        aria-hidden="true"
                      />
                    </motion.a>
                  );
                })}
              </nav>
            </div>

            {/* Bottom CTA & Coastal Touchpoints */}
            <div className="relative z-10 px-6 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] border-t border-[#D8C5A8]/70 bg-[#F8F1E6]/75">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookWorkshop();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#10483D] px-5 py-3.5 text-[15px] font-medium text-[#FFF9EF] hover:bg-[#123B32] active:scale-[0.98] shadow-[0_10px_22px_-10px_rgba(16,72,61,0.58)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D] transition-all cursor-pointer"
              >
                <span>Book Your Spot</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <div className="mt-3.5 space-y-2 text-[12px] text-[#252525]/82">
                <p className="inline-flex items-center gap-1.5">
                  <MapPin
                    className="h-3.5 w-3.5 text-[#286D65] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Yazu Goa, Marquis Beach Resort</span>
                </p>

                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <a
                    href={BRAND.phoneHref}
                    className="inline-flex items-center gap-1.5 font-medium text-[#10483D] hover:text-[#BC6632] transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{BRAND.phoneDisplay}</span>
                  </a>

                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#10483D] hover:text-[#BC6632] transition-colors"
                  >
                    <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{BRAND.instagramHandle}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
