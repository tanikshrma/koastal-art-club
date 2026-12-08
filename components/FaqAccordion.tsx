'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND, FAQ_ITEMS } from '@/data/koastal';
import { MustardBrushUnderline } from './CoastalIcons';

export default function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <div className="reveal-section mt-14 sm:mt-16 pt-12 sm:pt-14 border-t border-[#D8C5A8]/85">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Heading Column */}
        <div className="lg:col-span-4 text-center sm:text-left">
          <p className="text-[10.5px] sm:text-[12px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#BC6632]">
            GOOD TO KNOW
          </p>

          <h3 className="mt-2.5 font-serif text-[clamp(1.95rem,7vw,2.65rem)] sm:text-[clamp(2.1rem,2.9vw,2.65rem)] font-normal leading-[1.08] tracking-[-0.01em] text-[#10483D] text-balance">
            Workshop{' '}
            <span className="relative inline-block pb-1.5">
              FAQs.
              <span className="pointer-events-none absolute -bottom-0.5 left-0 right-0">
                <MustardBrushUnderline className="w-full h-2.5" />
              </span>
            </span>
          </h3>

          <p className="mt-3.5 text-[14.5px] sm:text-[15.5px] leading-[1.64] text-[#252525]/85">
            Quick answers before you pull up a chair by the beach. Still have a
            question? Call{' '}
            <a
              href={BRAND.phoneHref}
              className="font-semibold text-[#10483D] hover:underline underline-offset-4 decoration-[#BC6632]"
            >
              {BRAND.phoneRaw}
            </a>
            .
          </p>
        </div>

        {/* Right Collapsible Accordion Column */}
        <div className="lg:col-span-8 divide-y divide-[#D8C5A8]/80 border-y border-[#D8C5A8]/80">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`${item.id}-panel`}
                  className="flex w-full items-center justify-between gap-4 py-4 sm:py-4.5 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D] rounded-[2px]"
                >
                  <span className="font-serif text-[18px] sm:text-[20px] font-normal leading-[1.28] text-[#10483D] group-hover:text-[#123B32] transition-colors">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 sm:h-4.5 sm:w-4.5 shrink-0 text-[#BC6632] transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#10483D]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`${item.id}-panel`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-4 sm:pb-5 pr-6 text-[14.5px] sm:text-[15.5px] leading-[1.64] text-[#252525]/88">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
