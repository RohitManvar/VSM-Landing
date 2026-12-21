import React from 'react';
import { useTheme } from '../context/ThemeContext';

/**
 * Official iVSM Adaptive Brand Logo Component
 * Automatically switches between Black and White based on Light/Dark mode:
 * - Light Mode: Black logo & black wordmark
 * - Dark Mode: White logo & white wordmark
 */
export const VsmLogo = ({ 
  size = 'md', // 'sm' | 'md' | 'lg'
  iconOnly = false,
  showText = true,
  className = '' 
}) => {
  const heights = {
    sm: 'h-[20px] sm:h-[22px]',
    md: 'h-[21px] sm:h-[26px]',
    lg: 'h-[30px] sm:h-[36px]'
  };

  const textSizes = {
    sm: 'text-[15px]',
    md: 'text-[15px] sm:text-[17px]',
    lg: 'text-[20px] sm:text-[22px]'
  };

  const hClass = heights[size] || heights.md;
  const tClass = textSizes[size] || textSizes.md;

  const showWordmark = showText && !iconOnly;
  const iconAlt = showWordmark ? '' : 'iVSM';

  return (
    <div className={`inline-flex items-center gap-2 sm:gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      {/* Light Mode: Black Icon */}
      <img
        src="/assets/vsm-icon-black.png"
        alt={iconAlt}
        aria-hidden={showWordmark || undefined}
        width={70}
        height={70}
        className={`${hClass} w-auto object-contain block dark:hidden transition-transform duration-200 hover:scale-105 shrink-0`}
      />
      {/* Dark Mode: White Icon */}
      <img
        src="/assets/vsm-icon-white.png"
        alt={iconAlt}
        aria-hidden={showWordmark || undefined}
        width={70}
        height={70}
        className={`${hClass} w-auto object-contain hidden dark:block transition-transform duration-200 hover:scale-105 shrink-0`}
      />

      {showWordmark && (
        <span className={`font-bold ${tClass} tracking-tight font-sans text-black dark:text-white transition-colors duration-200 whitespace-nowrap`}>
          iVSM
        </span>
      )}
    </div>
  );
};

export const VsmMarkSvg = ({ className = 'w-44 h-44 sm:w-52 sm:h-52 text-black dark:text-white' }) => (
  // Traced from /assets/vsm-icon-black.png (same shape as public/favicon.svg)
  <svg viewBox="-5.7 -10.2 88 88" fill="none" aria-hidden="true" className={className}>
    <g stroke="currentColor" strokeWidth="6" strokeLinecap="round">
      <path d="M36 24C32 27.5 30 29.4 27.5 31.5" />
      <path d="M53 23.7C56.5 26.8 58 30 58 40" />
      <path d="M27.5 43.8C34 49.5 39 51 47 51" />
      <circle cx="43.5" cy="15.4" r="9.25" strokeWidth="6.5" />
      <circle cx="18.5" cy="39.4" r="9.25" strokeWidth="6.5" />
      <circle cx="58.1" cy="52.2" r="9.25" strokeWidth="6.5" />
    </g>
  </svg>
);

export default VsmLogo;
