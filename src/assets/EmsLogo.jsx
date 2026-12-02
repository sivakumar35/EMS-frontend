import React from 'react';

/**
 * Custom vector SVG recreation of the EMS — Explore My Services logo:
 * Gold semicircle enclosing repair tools (wrench, screwdriver, paintbrush, tap, electric plug)
 * above a pitched house roofline with 4-pane window and bold EMS wordmark.
 */
export default function EmsLogo({ variant = 'dark', size = 'md', showTagline = false }) {
  const sizes = {
    sm: 'h-9',
    md: 'h-11',
    lg: 'h-16',
    xl: 'h-24',
  };

  const isLight = variant === 'light';
  const mainText = isLight ? '#0B2447' : '#FFFFFF';
  const subText = isLight ? '#0B2447' : '#F8FAFC';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 180 145"
        className={`${sizes[size] || sizes.md} w-auto shrink-0`}
        role="img"
        aria-label="EMS Explore My Services Logo"
      >
        {/* Outer Gold Arc */}
        <path
          d="M 28 76 A 62 62 0 0 1 152 76"
          fill="none"
          stroke="#F5B700"
          strokeWidth="6.5"
          strokeLinecap="round"
        />

        {/* Tools inside the arc */}
        {/* Wrench (left) */}
        <g transform="translate(46, 36)" fill={isLight ? '#0B2447' : '#FFFFFF'}>
          <path d="M5 10 A6 6 0 1 1 13 4 L9 8 L12 11 L16 7 A6 6 0 0 1 8 15 L8 28 L4 28 Z" />
        </g>

        {/* Screwdriver */}
        <g transform="translate(68, 25)" fill={isLight ? '#0B2447' : '#FFFFFF'}>
          <rect x="3" y="0" width="3.5" height="16" rx="1" />
          <rect x="1.5" y="16" width="6.5" height="13" rx="2" fill="#F5B700" />
        </g>

        {/* Paintbrush (top center) */}
        <g transform="translate(83, 18)">
          <rect x="1" y="0" width="14" height="10" rx="1.5" fill="#F5B700" />
          <rect x="0" y="10" width="16" height="3.5" rx="1" fill={isLight ? '#0B2447' : '#FFFFFF'} />
          <path d="M5 13.5 L11 13.5 L9.8 25 L6.2 25 Z" fill={isLight ? '#0B2447' : '#FFFFFF'} />
        </g>

        {/* Water Tap */}
        <g transform="translate(103, 27)" fill={isLight ? '#0B2447' : '#FFFFFF'}>
          <rect x="2" y="2" width="12" height="3" rx="1.5" fill="#F5B700" />
          <rect x="6.5" y="4" width="3" height="5" />
          <path d="M1 10 L14 10 C17 10 19 12 19 15 L19 18 L15 18 L15 15 C15 14 14 13.5 13 13.5 L1 13.5 Z" />
          <path d="M17 20 C17 20 14.5 23.5 14.5 25 A2.5 2.5 0 0 0 19.5 25 C19.5 23.5 17 20 17 20 Z" fill="#F5B700" />
        </g>

        {/* Electric Plug */}
        <g transform="translate(125, 39)" fill={isLight ? '#0B2447' : '#FFFFFF'}>
          <rect x="3" y="0" width="2.5" height="6" rx="1" fill="#F5B700" />
          <rect x="9.5" y="0" width="2.5" height="6" rx="1" fill="#F5B700" />
          <path d="M1 6 L14 6 L14 12 C14 15.5 11 18 7.5 18 C4 18 1 15.5 1 12 Z" />
          <rect x="6" y="18" width="3" height="8" rx="1" />
        </g>

        {/* House Roofline */}
        <path
          d="M 18 82 L 90 46 L 162 82 L 152 82 L 90 52 L 28 82 Z"
          fill={isLight ? '#0B2447' : '#FFFFFF'}
        />
        {/* Chimney */}
        <rect x="131" y="55" width="9" height="14" fill={isLight ? '#0B2447' : '#FFFFFF'} />

        {/* 4-pane window */}
        <g transform="translate(83, 62)" fill={isLight ? '#0B2447' : '#FFFFFF'}>
          <rect x="0" y="0" width="6" height="6" rx="0.8" />
          <rect x="8" y="0" width="6" height="6" rx="0.8" />
          <rect x="0" y="8" width="6" height="6" rx="0.8" />
          <rect x="8" y="8" width="6" height="6" rx="0.8" />
        </g>

        {/* EMS Bold Wordmark */}
        <text
          x="90"
          y="108"
          textAnchor="middle"
          fill={mainText}
          fontFamily="Inter, Arial, sans-serif"
          fontWeight="900"
          fontSize="36"
          letterSpacing="3"
        >
          EMS
        </text>

        {/* EXPLORE */}
        <text
          x="90"
          y="124"
          textAnchor="middle"
          fill={subText}
          fontFamily="Inter, Arial, sans-serif"
          fontWeight="700"
          fontSize="13.5"
          letterSpacing="4.5"
        >
          EXPLORE
        </text>

        {/* — MY SERVICES — */}
        <line x1="22" y1="135" x2="43" y2="135" stroke="#F5B700" strokeWidth="2.2" strokeLinecap="round" />
        <text
          x="90"
          y="139"
          textAnchor="middle"
          fill="#F5B700"
          fontFamily="Inter, Arial, sans-serif"
          fontWeight="800"
          fontSize="11.5"
          letterSpacing="1.8"
        >
          MY SERVICES
        </text>
        <line x1="137" y1="135" x2="158" y2="135" stroke="#F5B700" strokeWidth="2.2" strokeLinecap="round" />
      </svg>

      {showTagline && (
        <div className="hidden sm:flex flex-col leading-tight">
          <span className={`text-xs font-semibold uppercase tracking-wider ${isLight ? 'text-ems-navy' : 'text-ems-gold'}`}>
            Your Home. Your Needs.
          </span>
          <span className={`text-[11px] ${isLight ? 'text-slate-500' : 'text-slate-300'}`}>
            One Platform.
          </span>
        </div>
      )}
    </div>
  );
}
