import React, { useState } from 'react';
import { Layers } from 'lucide-react';

interface SmartImageProps {
  src?: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackLabel?: string;
  aspectClass?: string;
  priority?: boolean;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  fallbackLabel,
  aspectClass = '',
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-[#202124] cad-grid-bg-dark flex flex-col justify-between p-6 border border-[#34383D] ${aspectClass} ${containerClassName}`}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs tracking-wider text-[#858A90] uppercase">
            VAN Technical Reference
          </span>
          <span className="h-2 w-8 bg-[#C9252C]" aria-hidden="true" />
        </div>

        {/* Subtle geometric piping lines */}
        <svg
          viewBox="0 0 320 120"
          className="w-full max-w-[260px] my-4 opacity-35"
          fill="none"
          aria-hidden="true"
        >
          <path d="M10 30 H220 V90 H310" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M10 60 H150 V30" stroke="#C9252C" strokeWidth="2" />
          <circle cx="150" cy="30" r="4" fill="#C9252C" />
          <circle cx="220" cy="60" r="4" fill="#FFFFFF" />
          <rect x="70" y="22" width="16" height="16" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>

        <div className="flex items-center gap-2.5 text-white">
          <Layers className="w-4 h-4 text-[#C9252C] shrink-0" aria-hidden="true" />
          <span className="font-display text-sm font-semibold tracking-tight">
            {fallbackLabel || alt}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F4F5F6] ${aspectClass} ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setHasError(true)}
        className={className}
      />
    </div>
  );
};
