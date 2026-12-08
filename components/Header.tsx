'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { NAV_ITEMS } from '@/data/koastal';
import { MustardBrushUnderline } from './CoastalIcons';
import MobileMenu from './MobileMenu';

interface HeaderProps {
  onBookWorkshop: () => void;
  onNavigateSection?: (sectionId: string) => void;
  onMobileMenuChange?: (open: boolean) => void;
}

export default function Header({
  onBookWorkshop,
  onNavigateSection,
  onMobileMenuChange,
}: HeaderProps) {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMobileMenu = (nextOpen: boolean) => {
    setMobileOpen(nextOpen);
    onMobileMenuChange?.(nextOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);

      const scrollPosition = window.scrollY + 140;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const item = NAV_ITEMS[i];
        const el = document.getElementById(item.sectionId);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(item.sectionId);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (href: string, sectionId: string) => {
    setActiveSection(sectionId);
    if (onNavigateSection) {
      onNavigateSection(sectionId);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-[#F8F1E6]/95 backdrop-blur-md shadow-[0_6px_22px_-12px_rgba(16,72,61,0.16)] border-b border-[#D8C5A8]/65'
            : 'bg-[#F8F1E6]/92 backdrop-blur-xs border-b border-[#D8C5A8]/35'
        }`}
      >
        <div className="mx-auto flex h-[66px] sm:h-[74px] lg:h-[86px] max-w-[1380px] items-center justify-between gap-4 sm:gap-6 px-4 sm:px-8 lg:px-14 xl:px-[70px]">
          {/* Left: Brand Emblem & Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate('#home', 'home');
            }}
            className="flex items-center gap-2 shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10483D] rounded-[4px]"
            aria-label="Koastal Art Club Home"
          >
            <div className="relative h-[44px] w-[44px] sm:h-[50px] sm:w-[50px] lg:h-[54px] lg:w-[54px] xl:h-[60px] xl:w-[60px] shrink-0 transition-transform duration-300 group-hover:scale-[1.04]">
              <Image
                src="/images/Koastal.png"
                alt="Koastal Art Club logo"
                fill
                priority
                sizes="(min-width: 1280px) 60px, (min-width: 1024px) 54px, (min-width: 640px) 50px, 44px"
                referrerPolicy="no-referrer"
                className="object-contain"
              />
            </div>
            <span className="font-sans text-[14px] min-[390px]:text-[15px] sm:text-[16px] lg:text-[15px] xl:text-[16.5px] font-bold leading-none tracking-[0.08em] text-[#10483D] whitespace-nowrap">
              KOASTAL ART CLUB
            </span>
          </a>

          {/* Centre: Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-3.5 xl:gap-6"
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <a
                  key={item.sectionId}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(item.href, item.sectionId);
                  }}
                  className={`relative py-1.5 text-[13px] xl:text-[14.5px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10483D] rounded-sm ${
                    isActive
                      ? 'text-[#10483D] font-semibold'
                      : 'text-[#252525]/90 hover:text-[#10483D]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 w-[112%]"
                      aria-hidden="true"
                    >
                      <MustardBrushUnderline className="w-full h-2.5" />
                    </span>
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Book Your Spot CTA & Refined Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBookWorkshop}
              className="hidden lg:inline-flex items-center gap-2 rounded-[4px] bg-[#10483D] px-5 xl:px-6 py-2.5 xl:py-3 text-[14px] xl:text-[15px] font-medium text-[#FFF9EF] hover:bg-[#123B32] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-[0_6px_16px_-8px_rgba(16,72,61,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D]"
            >
              <span>Book Your Spot</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => toggleMobileMenu(!mobileOpen)}
              className="group relative inline-flex lg:hidden h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-[4px] border border-[#10483D]/22 bg-[#FFF9EF]/90 text-[#10483D] shadow-[0_4px_12px_-6px_rgba(16,72,61,0.22)] hover:border-[#10483D]/50 hover:bg-[#F2E7D5]/80 active:scale-[0.95] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D]"
              aria-label={
                mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              aria-expanded={mobileOpen}
            >
              <span
                className="flex h-4 w-5 flex-col items-end justify-between"
                aria-hidden="true"
              >
                <span
                  className={`block h-[2px] rounded-full bg-[#10483D] transition-all duration-300 ease-out ${
                    mobileOpen
                      ? 'w-5 translate-y-[7px] rotate-45'
                      : 'w-5 group-hover:w-5'
                  }`}
                />
                <span
                  className={`block h-[2px] rounded-full bg-[#BC6632] transition-all duration-300 ease-out ${
                    mobileOpen
                      ? 'w-0 opacity-0'
                      : 'w-3.5 group-hover:w-5 opacity-100'
                  }`}
                />
                <span
                  className={`block h-[2px] rounded-full bg-[#10483D] transition-all duration-300 ease-out ${
                    mobileOpen
                      ? 'w-5 -translate-y-[7px] -rotate-45'
                      : 'w-4 group-hover:w-5'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        activeSection={activeSection}
        onClose={() => toggleMobileMenu(false)}
        onNavigate={handleNavigate}
        onBookWorkshop={onBookWorkshop}
      />
    </>
  );
}
