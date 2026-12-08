import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';
import { MustardBrushUnderline } from '@/components/CoastalIcons';

export default function NotFound() {
  return (
    <main className="min-h-screen paper-texture flex flex-col items-center justify-center px-5 py-16 text-center">
      <div className="mx-auto max-w-[540px]">
        <div className="mx-auto relative h-20 w-20 mb-6">
          <Image
            src="/images/Koastal.png"
            alt="Koastal Art Club logo"
            fill
            sizes="80px"
            referrerPolicy="no-referrer"
            className="object-contain"
          />
        </div>

        <p className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-[#286D65]">
          404 &bull; PAGE NOT FOUND
        </p>

        <h1 className="mt-3 font-serif text-[clamp(2.3rem,7.5vw,3.6rem)] font-normal leading-[1.06] text-[#10483D]">
          Lost Along{' '}
          <span className="relative inline-block pb-1.5">
            the Shore.
            <span className="pointer-events-none absolute -bottom-0.5 left-0 right-0">
              <MustardBrushUnderline className="w-full h-2.5 sm:h-3" />
            </span>
          </span>
        </h1>

        <p className="mt-5 text-[15.5px] sm:text-[16.5px] leading-[1.68] text-[#252525]/85">
          The page you are looking for has drifted out with the tide. Head back
          to our coastal studio home to explore our upcoming workshops in North
          Goa.
        </p>

        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#10483D] px-6 py-3 text-[15px] font-medium text-[#FFF9EF] hover:bg-[#123B32] active:scale-[0.98] transition-all shadow-[0_10px_22px_-10px_rgba(16,72,61,0.58)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10483D]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Koastal Art Club</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
