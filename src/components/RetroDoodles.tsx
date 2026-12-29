import React from 'react';

interface DoodleProps {
  className?: string;
}

export const DiscoFirework: React.FC<
  DoodleProps & { primary?: string; secondary?: string }
> = ({ className = 'w-12 h-12', primary = '#D6A954', secondary = '#E5A9B0' }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <path d="M40 6V20" stroke={primary} strokeWidth="3.2" strokeLinecap="round" />
    <path d="M40 60V74" stroke={primary} strokeWidth="3.2" strokeLinecap="round" />
    <path d="M6 40H20" stroke={primary} strokeWidth="3.2" strokeLinecap="round" />
    <path d="M60 40H74" stroke={primary} strokeWidth="3.2" strokeLinecap="round" />
    <path d="M16 16L26 26" stroke={secondary} strokeWidth="3" strokeLinecap="round" />
    <path d="M54 54L64 64" stroke={secondary} strokeWidth="3" strokeLinecap="round" />
    <path d="M64 16L54 26" stroke={secondary} strokeWidth="3" strokeLinecap="round" />
    <path d="M26 54L16 64" stroke={secondary} strokeWidth="3" strokeLinecap="round" />
    <path
      d="M40 29L42.8 37.2L51 40L42.8 42.8L40 51L37.2 42.8L29 40L37.2 37.2L40 29Z"
      fill={primary}
      stroke="#4A0E1E"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <circle cx="27" cy="14" r="2.4" fill="#A8CBD8" stroke="#4A0E1E" strokeWidth="1.2" />
    <circle cx="67" cy="29" r="2.2" fill="#E5A9B0" stroke="#4A0E1E" strokeWidth="1.2" />
    <circle cx="13" cy="52" r="2.2" fill="#721B2E" />
    <circle cx="53" cy="67" r="2.4" fill="#A8CBD8" stroke="#4A0E1E" strokeWidth="1.2" />
  </svg>
);

export const RetroStar: React.FC<DoodleProps & { color?: string }> = ({
  className = 'w-5 h-5',
  color = '#D6A954',
}) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M16 2C16.8 9.6 22.4 15.2 30 16C22.4 16.8 16.8 22.4 16 30C15.2 22.4 9.6 16.8 2 16C9.6 15.2 15.2 9.6 16 2Z"
      fill={color}
      stroke="#4A0E1E"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

export const VintageConfettiScatter: React.FC<DoodleProps> = ({
  className = 'w-full h-full',
}) => (
  <svg viewBox="0 0 450 800" fill="none" className={className} aria-hidden="true">
    <rect x="24" y="128" width="9" height="4.5" rx="1.5" transform="rotate(26 24 128)" fill="#E5A9B0" />
    <rect x="412" y="160" width="9" height="4.5" rx="1.5" transform="rotate(-30 412 160)" fill="#A8CBD8" />
    <circle cx="34" cy="186" r="3" fill="#D6A954" />
    <circle cx="420" cy="202" r="2.8" fill="#721B2E" />
    <rect x="18" y="346" width="8" height="4" rx="1.5" transform="rotate(-48 18 346)" fill="#D6A954" />
    <circle cx="428" cy="378" r="3" fill="#E5A9B0" />
    <rect x="418" y="518" width="8" height="4" rx="1.5" transform="rotate(34 418 518)" fill="#A8CBD8" />
    <circle cx="22" cy="542" r="2.8" fill="#721B2E" opacity="0.6" />
    <rect x="30" y="728" width="9" height="4.5" rx="1.5" transform="rotate(-24 30 728)" fill="#D6A954" />
    <circle cx="412" cy="726" r="3.4" fill="#A8CBD8" stroke="#4A0E1E" strokeWidth="1" />
    <rect x="416" y="760" width="8" height="4" rx="1.5" transform="rotate(38 416 760)" fill="#E5A9B0" />
    <circle cx="38" cy="768" r="2.8" fill="#721B2E" />
    <path d="M18 468C22 464 25 472 29 468" stroke="#721B2E" strokeWidth="1.8" strokeLinecap="round" opacity="0.45" />
    <path d="M418 300C422 296 426 303 430 298" stroke="#721B2E" strokeWidth="1.8" strokeLinecap="round" opacity="0.45" />
  </svg>
);

export const CalendarDoodle: React.FC<DoodleProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
    <rect x="6" y="10" width="32" height="28" rx="6" fill="#FBF1E0" stroke="#D6A954" strokeWidth="2.4" />
    <path d="M6 16C6 12.6863 8.68629 10 12 10H32C35.3137 10 38 12.6863 38 16V20H6V16Z" fill="#E5A9B0" stroke="#D6A954" strokeWidth="2.2" />
    <path d="M14 6V13" stroke="#D6A954" strokeWidth="3" strokeLinecap="round" />
    <path d="M30 6V13" stroke="#D6A954" strokeWidth="3" strokeLinecap="round" />
    <circle cx="14" cy="14" r="1.4" fill="#4A0E1E" />
    <circle cx="30" cy="14" r="1.4" fill="#4A0E1E" />
    <text
      x="22"
      y="33.5"
      textAnchor="middle"
      fill="#4A0E1E"
      fontSize="14.5"
      fontWeight="800"
      fontFamily="Shrikhand, Georgia, serif"
    >
      8
    </text>
  </svg>
);

export const ClockDoodle: React.FC<DoodleProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
    <circle cx="22" cy="23" r="15.5" fill="#A8CBD8" stroke="#D6A954" strokeWidth="2.4" />
    <circle cx="22" cy="23" r="11.5" fill="#FBF1E0" stroke="#4A0E1E" strokeWidth="1.8" />
    <path d="M22 14V23V31" stroke="#4A0E1E" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="22" cy="23" r="2.2" fill="#721B2E" stroke="#4A0E1E" strokeWidth="1.2" />
    <circle cx="22" cy="5.5" r="2" fill="#D6A954" stroke="#4A0E1E" strokeWidth="1.2" />
    <path d="M10 10L6 13.5" stroke="#E5A9B0" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M34 10L38 13.5" stroke="#E5A9B0" strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);

export const PinDoodle: React.FC<DoodleProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
    <ellipse cx="22" cy="37.5" rx="9" ry="3" fill="#D6A954" opacity="0.6" />
    <path
      d="M22 6C14.8203 6 9 11.7163 9 18.7677C9 27.9495 22 37 22 37C22 37 35 27.9495 35 18.7677C35 11.7163 29.1797 6 22 6Z"
      fill="#E5A9B0"
      stroke="#D6A954"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <circle cx="22" cy="18.5" r="5.5" fill="#721B2E" stroke="#FBF1E0" strokeWidth="1.8" />
    <circle cx="20.2" cy="16.8" r="1.4" fill="#FBF1E0" />
  </svg>
);

export const RetroSwirlLine: React.FC<DoodleProps & { color?: string }> = ({
  className = 'w-28 h-2.5',
  color = '#D6A954',
}) => (
  <svg viewBox="0 0 128 12" fill="none" className={className} aria-hidden="true">
    <path
      d="M2 6C12 1 22 11 32 6C42 1 52 11 62 6C72 1 82 11 92 6C102 1 112 11 126 6"
      stroke={color}
      strokeWidth="2.6"
      strokeLinecap="round"
    />
  </svg>
);

export const WavySectionDivider: React.FC<{
  fill?: string;
  bg?: string;
  flip?: boolean;
}> = ({ fill = '#F6E2DD', bg = 'transparent', flip = false }) => (
  <svg
    viewBox="0 0 720 36"
    preserveAspectRatio="none"
    className={`w-full h-7 sm:h-9 block ${flip ? 'rotate-180' : ''}`}
    style={{ backgroundColor: bg }}
    aria-hidden="true"
  >
    <path
      d="M0 18C45 36 90 0 135 18C180 36 225 0 270 18C315 36 360 0 405 18C450 36 495 0 540 18C585 36 630 0 675 18C698 27 710 24 720 18V36H0V18Z"
      fill={fill}
    />
  </svg>
);

