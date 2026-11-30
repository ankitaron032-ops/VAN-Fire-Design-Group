import React from 'react';

interface BrandLogoProps {
  variant?: 'header' | 'full' | 'inverse';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'header',
  className = '',
}) => {
  const isInverse = variant === 'inverse';

  if (variant === 'header') {
    return (
      <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
        {/* Geometric fire & sprinkler architectural emblem */}
        <svg
          width="28"
          height="28"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect width="36" height="36" fill="#202124" />
          {/* Sprinkler pipe stem & deflector geometry */}
          <line x1="18" y1="5" x2="18" y2="11" stroke="#FFFFFF" strokeWidth="2.2" />
          <path d="M11 13H25" stroke="#C9252C" strokeWidth="2.5" strokeLinecap="square" />
          {/* Architectural V-A-N inspired angular frame / water spray vector */}
          <path
            d="M8.5 18L18 30L27.5 18"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <circle cx="18" cy="9" r="2" fill="#C9252C" />
        </svg>
        <span className="font-display text-lg font-extrabold tracking-tight text-[#202124] leading-none">
          VAN <span className="font-semibold text-[#34383D]">Fire Design Group</span>
        </span>
      </span>
    );
  }

  return (
    <div className={`inline-flex flex-col select-none ${className}`}>
      <div className="inline-flex items-center gap-3">
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect
            width="36"
            height="36"
            fill={isInverse ? '#34383D' : '#202124'}
          />
          <line x1="18" y1="5" x2="18" y2="11" stroke="#FFFFFF" strokeWidth="2.2" />
          <path d="M10.5 13H25.5" stroke="#C9252C" strokeWidth="2.5" strokeLinecap="square" />
          <path
            d="M8.5 18L18 30L27.5 18"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <circle cx="18" cy="9" r="2.2" fill="#C9252C" />
        </svg>
        <div className="flex flex-col">
          <div className="flex items-baseline gap-1.5">
            <span
              className={`font-display text-2xl font-extrabold tracking-[0.06em] leading-none ${
                isInverse ? 'text-white' : 'text-[#202124]'
              }`}
            >
              VAN
            </span>
            <span className="inline-block h-1.5 w-1.5 bg-[#C9252C]" aria-hidden="true" />
          </div>
          <span
            className={`font-display text-[10px] font-semibold tracking-[0.24em] uppercase mt-1 leading-none ${
              isInverse ? 'text-[#858A90]' : 'text-[#34383D]'
            }`}
          >
            FIRE DESIGN GROUP
          </span>
        </div>
      </div>
    </div>
  );
};
