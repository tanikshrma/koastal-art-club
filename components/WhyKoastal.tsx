import React from 'react';
import Image from 'next/image';
import { Heart } from 'lucide-react';
import { WHY_KOASTAL_BENEFITS } from '@/data/koastal';
import {
  CommunityUsersOutlineIcon,
  MustardBrushUnderline,
  PaletteOutlineIcon,
  PalmOutlineIcon,
  ShellOutlineIcon,
  SuppliesBoxOutlineIcon,
} from './CoastalIcons';

export default function WhyKoastal() {
  return (
    <section
      aria-labelledby="why-koastal-heading"
      className="relative overflow-hidden paper-texture py-16 sm:py-20 lg:py-[108px]"
    >
      {/* Subtle Decorative Coastal Accents in Outer Margins on Desktop */}
      <div
        className="pointer-events-none select-none hidden xl:block absolute right-10 top-14 w-28 opacity-[0.22] mix-blend-multiply rotate-[10deg]"
        aria-hidden="true"
      >
        <Image
          src="/images/Hand-Drawn Golden Scallop Shell.png"
          alt=""
          width={140}
          height={130}
          sizes="112px"
          referrerPolicy="no-referrer"
          className="w-full h-auto object-contain"
        />
      </div>

      <div
        className="pointer-events-none select-none hidden xl:block absolute left-10 bottom-12 w-32 opacity-[0.38] -rotate-6"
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
        {/* Centred Editorial Section Heading */}
        <div className="mx-auto max-w-[780px] text-center reveal-section">
          <p className="text-[10.5px] sm:text-[12px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#BC6632]">
            WHY KOASTAL ART CLUB
          </p>

          <h2
            id="why-koastal-heading"
            className="mt-2.5 sm:mt-3.5 font-serif text-[clamp(2.05rem,7.8vw,3.1rem)] sm:text-[clamp(2.45rem,4vw,3.65rem)] font-normal leading-[1.08] tracking-[-0.01em] text-[#10483D] text-balance"
          >
            <span className="whitespace-nowrap">A Little Art.</span>{' '}
            <span className="relative inline-block pb-1.5 sm:pb-2 whitespace-nowrap">
              A Lot of Joy.
              <span className="pointer-events-none absolute -bottom-0.5 left-0 right-0">
                <MustardBrushUnderline className="w-full h-2.5 sm:h-3" />
              </span>
            </span>
          </h2>

          <p className="mx-auto mt-3.5 sm:mt-4 max-w-[600px] text-[14px] sm:text-[16px] lg:text-[17px] leading-[1.6] sm:leading-[1.66] text-[#252525]/85">
            Thoughtfully set up by the shore so you can slow down, play with
            colour, and take home something handmade.
          </p>
        </div>

        {/* Architectural Hairline Editorial Grid: 2x3 Centred on Mobile, 3x2 Centred on Desktop */}
        <div className="mt-10 sm:mt-14 lg:mt-16 border-y border-[#D8C5A8]/85">
          <div className="grid grid-cols-2 lg:grid-cols-3">
            {WHY_KOASTAL_BENEFITS.map((item, idx) => {
              const isLeftColMobile = idx % 2 === 0;
              const isNotLastRowMobile = idx < 4;
              const isNotLastColDesktop = (idx + 1) % 3 !== 0;
              const isFirstRowDesktop = idx < 3;

              return (
                <div
                  key={item.id}
                  className={`why-card-stagger group flex flex-col items-center text-center px-3.5 py-6 sm:px-7 sm:py-9 lg:px-9 lg:py-11 transition-colors duration-300 hover:bg-[#FFF9EF]/55 ${
                    isLeftColMobile
                      ? 'max-lg:border-r max-lg:border-[#D8C5A8]/75'
                      : ''
                  } ${
                    isNotLastRowMobile
                      ? 'max-lg:border-b max-lg:border-[#D8C5A8]/75'
                      : ''
                  } ${
                    isNotLastColDesktop
                      ? 'lg:border-r lg:border-[#D8C5A8]/80'
                      : ''
                  } ${
                    isFirstRowDesktop
                      ? 'lg:border-b lg:border-[#D8C5A8]/80'
                      : ''
                  }`}
                >
                  {/* Handcrafted Coastal Icon Medallion */}
                  <div className="mb-3.5 sm:mb-5 flex h-12 w-12 sm:h-15 sm:w-15 items-center justify-center rounded-full border border-[#BC6632]/30 bg-[#FFF9EF]/85 text-[#BC6632] shadow-[0_6px_16px_-10px_rgba(188,102,50,0.35)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-[#BC6632]/75 group-hover:bg-[#FFF9EF]">
                    {item.icon === 'palette' && (
                      <PaletteOutlineIcon className="h-6.5 w-6.5 sm:h-8 sm:w-8" />
                    )}
                    {item.icon === 'package' && (
                      <SuppliesBoxOutlineIcon className="h-6.5 w-6.5 sm:h-8 sm:w-8" />
                    )}
                    {item.icon === 'palm' && (
                      <PalmOutlineIcon className="h-6.5 w-6.5 sm:h-8 sm:w-8" />
                    )}
                    {item.icon === 'shell' && (
                      <ShellOutlineIcon className="h-6.5 w-6.5 sm:h-8 sm:w-8" />
                    )}
                    {item.icon === 'users' && (
                      <CommunityUsersOutlineIcon className="h-6.5 w-6.5 sm:h-8 sm:w-8" />
                    )}
                    {item.icon === 'heart' && (
                      <Heart
                        className="h-5.5 w-5.5 sm:h-7 sm:w-7 stroke-[1.55]"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  {/* Editorial Serif Title */}
                  <h3 className="font-serif text-[18px] sm:text-[23px] font-normal leading-[1.18] text-[#10483D] text-balance">
                    {item.title}
                  </h3>

                  {/* Delicate Terracotta Micro-Rule */}
                  <span
                    className="mt-2.5 h-[1.5px] w-7 bg-[#BC6632]/45 transition-all duration-300 group-hover:w-11 group-hover:bg-[#BC6632]"
                    aria-hidden="true"
                  />

                  {/* Benefit Description */}
                  <p className="mt-2.5 sm:mt-3 max-w-[260px] text-[13px] sm:text-[15px] leading-[1.56] sm:leading-[1.64] text-[#252525]/85">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
