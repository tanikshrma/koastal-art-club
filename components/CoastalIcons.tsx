import React from 'react';

interface IconProps {
  className?: string;
}

export function ShellOutlineIcon({ className = 'w-10 h-10' }: IconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Scalloped 5-lobe coastal shell contour */}
      <path
        d="M15.2 31.2L8.4 23.6C5.5 20.3 5.7 15.3 9 12.6C10.5 11.4 12.3 11.1 13.7 11.5C14.7 9.4 17.1 8 20 8C22.9 8 25.3 9.4 26.3 11.5C27.7 11.1 29.5 11.4 31 12.6C34.3 15.3 34.5 20.3 31.6 23.6L24.8 31.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Shell hinge & winged base */}
      <path
        d="M12.5 31.2H27.5C27.5 33.4 25.9 34.5 24 34.5H16C14.1 34.5 12.5 33.4 12.5 31.2Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      {/* Curved radiating scallop flutes */}
      <path
        d="M20 31V8.4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M18.6 31C16.8 23.8 14.9 17.2 13.7 11.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M17.2 31C13.8 25.4 10.7 20.2 8.7 15.6"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      <path
        d="M21.4 31C23.2 23.8 25.1 17.2 26.3 11.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M22.8 31C26.2 25.4 29.3 20.2 31.3 15.6"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PaletteOutlineIcon({ className = 'w-10 h-10' }: IconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Balanced artist palette with thumb indentation */}
      <path
        d="M20.2 8.5C12.3 8.5 6.5 14.3 6.5 21.5C6.5 28.6 12.2 33.8 19.3 33.8C21.6 33.8 23.2 32.3 23.2 30.3C23.2 29.4 22.8 28.6 22.3 28C21.8 27.4 21.6 26.7 21.7 25.9C21.9 24.4 23.2 23.4 24.8 23.4H27.4C31.4 23.4 34 20.6 34 17C34 12.1 28 8.5 20.2 8.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Paint wells following outer arc */}
      <circle cx="12.5" cy="19.5" r="1.8" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="15.8" cy="14.2" r="1.8" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="22.2" cy="13.4" r="1.8" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="27.8" cy="16.4" r="1.75" stroke="currentColor" strokeWidth="1.6" />
      {/* Thumb hole */}
      <circle cx="15.6" cy="26.8" r="2.2" stroke="currentColor" strokeWidth="1.65" />
      {/* Sleek fine paintbrush tucked beside palette */}
      <path
        d="M27.4 31.8L34.6 24.6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M27.4 31.8C26.2 31.5 25 32.2 24.7 33.5C24.5 34.2 24.1 34.8 23.6 35.1C25.3 35.5 27.2 34.9 27.8 33.6C28.1 32.9 27.9 32.2 27.4 31.8Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PalmOutlineIcon({ className = 'w-10 h-10' }: IconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Gentle sandy coastal ground */}
      <path
        d="M9.5 34.5C14.5 32.8 25.5 32.8 30.5 34.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      {/* Gracefully curved tapered palm trunk */}
      <path
        d="M17.2 33.5C17.5 26.8 19.1 21 21.8 15.2"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M20.3 33.5C20.5 27.4 21.5 21.8 23 16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Arching tropical palm fronds */}
      <path
        d="M22.2 15.2C18.5 11.4 12.8 10.6 7.8 13.8C11.6 14 15.6 14.5 18.8 16.2"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22.2 15.2C18.2 14.8 13.4 16.5 10.2 20.6C13.6 19.2 17.2 18.2 20.2 18"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22.2 15.2C20.6 10.6 17.2 7.4 12.6 6.8C15.8 9.2 18.4 11.8 20.4 14.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22.2 15.2C24.4 10.5 28.6 8.2 33.4 9.2C29.8 11 26.6 12.8 24 15.2"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22.2 15.2C27.2 13.2 32.2 14.4 35.4 18.4C31.8 17.4 28 17 24.4 17.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Delicate coastal heart for "Made with Love in Goa" */}
      <path
        d="M29.4 28.4C29.4 28.4 26 26.2 26 23.9C26 22.8 26.8 22 27.8 22C28.5 22 29.1 22.4 29.4 23C29.7 22.4 30.3 22 31 22C32 22 32.8 22.8 32.8 23.9C32.8 26.2 29.4 28.4 29.4 28.4Z"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SuppliesBoxOutlineIcon({ className = 'w-9 h-9' }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 7L39 15V33L24 41L9 33V15L24 7Z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M9 15L24 23L39 15M24 23V41"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M16.5 11L31.5 19"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CommunityUsersOutlineIcon({ className = 'w-9 h-9' }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="15.5" r="5" stroke="currentColor" strokeWidth="2.1" />
      <path
        d="M14.5 36.5C14.5 30.8 18.8 26.5 24 26.5C29.2 26.5 33.5 30.8 33.5 36.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <circle cx="12.5" cy="19.5" r="3.6" stroke="currentColor" strokeWidth="1.9" />
      <path
        d="M6.5 35.5C6.5 31.5 9.1 28.5 12.8 28.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <circle cx="35.5" cy="19.5" r="3.6" stroke="currentColor" strokeWidth="1.9" />
      <path
        d="M41.5 35.5C41.5 31.5 38.9 28.5 35.2 28.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MustardBrushUnderline({
  className = 'w-44 h-3.5',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 240 20"
      fill="none"
      preserveAspectRatio="none"
      className={`brush-underline ${className}`}
      aria-hidden="true"
    >
      <path
        d="M4 13.5 C48 7.2, 114 5.2, 180 7.6 C206 8.6, 224 10.6, 236 12.2 C226 14.4, 200 13.8, 172 13.2 C110 11.8, 48 13.8, 10 16.5 C5 16.9, 2 14.8, 4 13.5 Z"
        fill="#BC6632"
      />
      <path
        d="M24 9.8 C78 6.2, 146 5.8, 212 9.2"
        stroke="#D9854F"
        strokeWidth="1.7"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  );
}
