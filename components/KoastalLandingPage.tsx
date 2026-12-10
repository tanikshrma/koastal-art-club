'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUp, MessageCircle, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  BRAND,
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
  type WorkshopItem,
} from '@/data/koastal';
import Header from './Header';
import Hero from './Hero';
import AboutSection from './AboutSection';
import WorkshopSection from './WorkshopSection';
import UpcomingExperiences from './UpcomingExperiences';
import WhyKoastal from './WhyKoastal';
import PrivateExperiences from './PrivateExperiences';
import GallerySection from './GallerySection';
import ReviewsSection from './ReviewsSection';
import CommunitySection from './CommunitySection';
import InstagramSection from './InstagramSection';
import FaqAccordion from './FaqAccordion';
import FinalCTA from './FinalCTA';
import dynamic from 'next/dynamic';
import Footer from './Footer';

const WorkshopModal = dynamic(() => import('./WorkshopModal'), { ssr: false });
const GalleryLightbox = dynamic(() => import('./GalleryLightbox'), {
  ssr: false,
});
const EnquiryModal = dynamic(() => import('./EnquiryModal'), { ssr: false });

gsap.registerPlugin(ScrollTrigger);

export default function KoastalLandingPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const [selectedWorkshop, setSelectedWorkshop] =
    useState<WorkshopItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryTopic, setEnquiryTopic] = useState(
    'Upcoming Coastal Workshops'
  );
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showMobileCta, setShowMobileCta] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const isAnyOverlayOpen =
    Boolean(selectedWorkshop) ||
    lightboxIndex !== null ||
    enquiryOpen ||
    mobileMenuOpen;

  const updateScrollState = useCallback(() => {
    const scrollY =
      window.scrollY ||
      document.documentElement.scrollTop ||
      document.body.scrollTop ||
      0;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    setShowMobileCta(scrollY > 36);
    setShowBackToTop(scrollY > 300);
    setScrollProgress(
      docHeight > 0
        ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100))
        : 0
    );
  }, []);

  // Track scroll position for floating Back to Top & scroll-revealed Mobile CTA
  useEffect(() => {
    const rafId = window.requestAnimationFrame(updateScrollState);
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [updateScrollState]);

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'home') {
      if (lenisRef.current) {
        lenisRef.current.start();
        lenisRef.current.scrollTo(0, { duration: 1.15 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const el = document.getElementById(sectionId);
    if (!el) return;

    if (lenisRef.current) {
      lenisRef.current.start();
      lenisRef.current.scrollTo(el, { offset: -78, duration: 1.15 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const scrollToTop = useCallback(() => {
    scrollToSection('home');
  }, [scrollToSection]);

  const openEnquiry = (topic = 'Upcoming Coastal Workshops') => {
    setSelectedWorkshop(null);
    setEnquiryTopic(topic);
    setEnquiryOpen(true);
  };

  // Pause Lenis inertia while any modal or lightbox is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (isAnyOverlayOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [isAnyOverlayOpen]);

  // Smooth inertial Lenis scrolling synced with GSAP & full-page ScrollTrigger animations
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !pageRef.current) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', () => {
      ScrollTrigger.update();
      updateScrollState();
    });

    const onTicker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTicker);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // 1. Hero staggered editorial entrance
      gsap.from('.hero-stagger', {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Hero painted seashells soft reveal
      gsap.from('.hero-image-reveal', {
        opacity: 0,
        scale: 1.04,
        duration: 1.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      // 2. Smooth editorial section reveals across all bands
      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((section) => {
        gsap.from(section, {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // 3. Polaroid frame entrance reveals (About & Private)
      gsap.utils.toArray<HTMLElement>('.polaroid-reveal').forEach((frame) => {
        gsap.from(frame, {
          y: 34,
          scale: 0.96,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'opacity,y,scale',
          scrollTrigger: {
            trigger: frame,
            start: 'top 85%',
            once: true,
          },
        });
      });

      // 4. Deep Teal Brushstroke smooth paint slide-in
      gsap.utils.toArray<HTMLElement>('.teal-brush-reveal').forEach((brush) => {
        gsap.from(brush, {
          xPercent: -6,
          opacity: 0,
          duration: 0.95,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: brush,
            start: 'top 85%',
            once: true,
          },
        });
      });

      // 5. Why Koastal 6-benefit stagger
      gsap.from('.why-card-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.why-card-stagger',
          start: 'top 86%',
          once: true,
        },
      });

      // 6. Gallery 5 Polaroids table-spread cascade
      gsap.from('.gallery-polaroid-stagger', {
        y: 32,
        scale: 0.94,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'opacity,y,scale',
        scrollTrigger: {
          trigger: '#gallery',
          start: 'top 76%',
          once: true,
        },
      });

      // 7. Community circular painted shell portrait reveal
      gsap.from('.community-portrait-reveal', {
        scale: 0.9,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#contact',
          start: 'top 82%',
          once: true,
        },
      });

      // 8. Footer columns smooth upward entrance
      gsap.from('.footer-col-stagger', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: 'footer',
          start: 'top 90%',
          once: true,
        },
      });

      // 9. Animated hand-painted mustard brush underlines
      gsap.utils.toArray<SVGElement>('.brush-underline').forEach((stroke) => {
        gsap.from(stroke, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: stroke,
            start: 'top 90%',
            once: true,
          },
        });
      });

      // 10. Subtle continuous scroll parallax depth on desktop
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        gsap.to('.hero-parallax-img', {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.utils
          .toArray<HTMLElement>('.parallax-banner-img')
          .forEach((img) => {
            gsap.fromTo(
              img,
              { yPercent: -6 },
              {
                yPercent: 6,
                ease: 'none',
                scrollTrigger: {
                  trigger: img.parentElement,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                },
              }
            );
          });

        gsap.utils
          .toArray<HTMLElement>('.polaroid-float')
          .forEach((wrapper) => {
            gsap.fromTo(
              wrapper,
              { y: 16 },
              {
                y: -16,
                ease: 'none',
                scrollTrigger: {
                  trigger: wrapper,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                },
              }
            );
          });
      });
    }, pageRef);

    let resizeTimer: number | undefined;
    const handleViewportResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 180);
    };
    window.addEventListener('resize', handleViewportResize, { passive: true });

    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleViewportResize);
      ctx.revert();
      gsap.ticker.remove(onTicker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [updateScrollState]);

  return (
    <div ref={pageRef} className="min-h-screen flex flex-col paper-texture">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[4px] focus:bg-[#10483D] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[#FFF9EF] focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Header
        onBookWorkshop={() => openEnquiry('Upcoming Coastal Workshops')}
        onNavigateSection={scrollToSection}
        onMobileMenuChange={setMobileMenuOpen}
      />

      <main id="main-content" className="flex-1">
        {/* 1. Hero Section */}
        <Hero
          onBookSpot={() => openEnquiry('Upcoming Coastal Workshops')}
          onExploreWorkshops={() => scrollToSection('workshops')}
        />

        {/* 2. Collaboration Lockup & About Section */}
        <AboutSection
          onDiscoverWorkshops={() => scrollToSection('workshops')}
        />

        {/* 3. Workshops Section (10 Workshop Activities) */}
        <WorkshopSection
          onSelectWorkshop={(workshop) => setSelectedWorkshop(workshop)}
          onBookSpot={() => openEnquiry('Upcoming Coastal Workshops')}
        />

        {/* 4. Schedule & Venue Coastal Banner */}
        <UpcomingExperiences
          onBookSpot={() => openEnquiry('Upcoming Coastal Workshops')}
        />

        {/* 5. Why Koastal Art Club (6 Benefits) */}
        <WhyKoastal />

        {/* 6. Private Workshops Section */}
        <PrivateExperiences
          onPlanPrivateWorkshop={() => openEnquiry('Private Creative Workshop')}
        />

        {/* 7. Gallery Section */}
        <GallerySection onOpenLightbox={(index) => setLightboxIndex(index)} />

        {/* 8. Participant Reviews Section (Hidden Until Genuine Reviews Are Added) */}
        <ReviewsSection />

        {/* 9 & 10. Community, Instagram & Workshop FAQs */}
        <section
          id="contact"
          aria-label="Contact, Community, Instagram, and Frequently Asked Questions"
          className="relative overflow-hidden paper-texture py-14 sm:py-20 lg:py-[96px] scroll-mt-20"
        >
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14 xl:px-[70px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-0">
              <div className="lg:col-span-7">
                <CommunitySection />
              </div>
              <div className="lg:col-span-5">
                <InstagramSection />
              </div>
            </div>

            <FaqAccordion />
          </div>
        </section>

        {/* 11. Final CTA Ocean Waves Banner */}
        <FinalCTA onBookSpot={() => openEnquiry('Upcoming Coastal Workshops')} />
      </main>

      {/* 11. Footer */}
      <Footer
        onOpenEnquiry={(topic) => openEnquiry(topic)}
        onNavigateSection={scrollToSection}
        onScrollTop={scrollToTop}
      />

      {/* Interactive Overlays (Lazy-Loaded On Demand) */}
      {selectedWorkshop && (
        <WorkshopModal
          workshop={selectedWorkshop}
          onClose={() => setSelectedWorkshop(null)}
          onSelectWorkshop={(workshop) => setSelectedWorkshop(workshop)}
          onEnquire={(title) => openEnquiry(title)}
        />
      )}

      {lightboxIndex !== null && (
        <GalleryLightbox
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={(idx) => setLightboxIndex(idx)}
        />
      )}

      {enquiryOpen && (
        <EnquiryModal
          isOpen={enquiryOpen}
          initialTopic={enquiryTopic}
          onClose={() => setEnquiryOpen(false)}
        />
      )}

      {/* Animated Circular Floating Back to Top Button (Clears Floating Mobile CTA) */}
      <AnimatePresence>
        {showBackToTop && !isAnyOverlayOpen && (
          <motion.button
            key="back-to-top-circle"
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
            initial={{ opacity: 0, scale: 0.72, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.72, y: 16 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.93 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="group fixed right-4 bottom-[80px] sm:right-6 lg:bottom-6 z-40 flex h-12 w-12 sm:h-[52px] sm:w-[52px] items-center justify-center rounded-full p-[3px] shadow-[0_14px_30px_-6px_rgba(16,56,47,0.55)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D]"
            style={{
              background: `conic-gradient(#BC6632 ${scrollProgress}%, rgba(216,197,168,0.45) ${scrollProgress}%)`,
            }}
          >
            <span className="flex h-full w-full items-center justify-center rounded-full bg-[#10483D] text-[#FFF9EF] group-hover:bg-[#123B32] transition-colors">
              <motion.span
                aria-hidden="true"
                animate={{ y: [1.5, -2.5, 1.5] }}
                transition={{
                  duration: 2.1,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="flex items-center justify-center"
              >
                <ArrowUp className="h-5 w-5 stroke-[2.1]" />
              </motion.span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Mobile Floating Bottom "WhatsApp Now" & "Call 9956666296" Buttons */}
      <AnimatePresence>
        {showMobileCta && !isAnyOverlayOpen && (
          <motion.div
            key="mobile-floating-contact-cta"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-4 lg:hidden"
          >
            <div className="grid w-full max-w-[400px] grid-cols-2 gap-2.5">
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="pointer-events-auto inline-flex items-center justify-center gap-1.5 min-[380px]:gap-2 rounded-[4px] border border-[#FFF9EF]/22 bg-[#10483D] px-3 min-[380px]:px-4 py-3 text-[13px] min-[380px]:text-[14px] font-medium text-[#FFF9EF] hover:bg-[#123B32] active:scale-[0.98] shadow-[0_16px_32px_-8px_rgba(16,56,47,0.6)] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp Now</span>
              </a>

              <a
                href={BRAND.phoneHref}
                className="pointer-events-auto inline-flex items-center justify-center gap-1.5 min-[380px]:gap-2 rounded-[4px] border border-[#10483D]/55 bg-[#FFF9EF] px-3 min-[380px]:px-4 py-3 text-[13px] min-[380px]:text-[14px] font-medium text-[#10483D] hover:bg-[#F2E7D5] active:scale-[0.98] shadow-[0_14px_28px_-8px_rgba(16,56,47,0.38)] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#BC6632]" aria-hidden="true" />
                <span>Call {BRAND.phoneRaw}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
