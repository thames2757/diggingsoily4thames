import React from 'react';

interface DiamondIconProps {
  className?: string;
  animateSparkles?: boolean;
}

export const DiamondIcon: React.FC<DiamondIconProps> = ({
  className = 'w-10 h-10',
  animateSparkles = true,
}) => {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="diamondTop" x1="12" y1="14" x2="52" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#BAE6FD" />
          <stop offset="50%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="diamondBottom" x1="16" y1="26" x2="48" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="55%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>
      </defs>

      {/* Soft outer glow halo */}
      <circle cx="32" cy="33" r="22" fill="#38BDF8" fillOpacity="0.18" />

      {/* Main Diamond Crown & Pavilion */}
      <polygon
        points="18,14 46,14 56,26 32,54 8,26"
        fill="url(#diamondBottom)"
        stroke="#E0F2FE"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Crown top facets */}
      <polygon points="18,14 46,14 40,26 24,26" fill="#E0F2FE" fillOpacity="0.88" />
      <polygon points="18,14 24,26 8,26" fill="url(#diamondTop)" />
      <polygon points="46,14 56,26 40,26" fill="#0284C7" fillOpacity="0.85" />

      {/* Lower facets */}
      <polygon points="8,26 24,26 32,54" fill="#38BDF8" fillOpacity="0.72" />
      <polygon points="24,26 40,26 32,54" fill="#7DD3FC" fillOpacity="0.9" />
      <polygon points="40,26 56,26 32,54" fill="#0369A1" fillOpacity="0.85" />

      {/* Crisp facet highlight lines */}
      <path
        d="M8 26H56M18 14L24 26L32 54M46 14L40 26L32 54"
        stroke="#E0F2FE"
        strokeOpacity="0.65"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Animated Sparkles */}
      <g className={animateSparkles ? 'animate-sparkle-twinkle origin-[13px_13px]' : ''}>
        <path
          d="M13 6L14.5 11.5L20 13L14.5 14.5L13 20L11.5 14.5L6 13L11.5 11.5L13 6Z"
          fill="#FFFFFF"
        />
      </g>
      <g className={animateSparkles ? 'animate-sparkle-twinkle-delayed origin-[51px_16px]' : ''}>
        <path
          d="M51 11L52.1 14.9L56 16L52.1 17.1L51 21L49.9 17.1L46 16L49.9 14.9L51 11Z"
          fill="#E0F2FE"
        />
      </g>
      <g className={animateSparkles ? 'animate-sparkle-twinkle origin-[50px_44px]' : ''}>
        <path
          d="M50 40L50.8 43.2L54 44L50.8 44.8L50 48L49.2 44.8L46 44L49.2 43.2L50 40Z"
          fill="#BAE6FD"
        />
      </g>
    </svg>
  );
};
