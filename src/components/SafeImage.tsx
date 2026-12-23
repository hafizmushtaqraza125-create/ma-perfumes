import React, { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#191714] via-[#12110F] to-[#0a0a0a] text-[#D4AF37]/80 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          className="mb-3 opacity-70"
          aria-hidden="true"
        >
          <path d="M9 3h6v3H9z" />
          <path d="M10 6v2M14 6v2" />
          <rect x="6" y="8" width="12" height="13" rx="2" />
          <path d="M9 14h6" opacity="0.5" />
        </svg>
        <span className="font-serif text-base tracking-wide text-[#F5F2EA]/80">
          {fallbackLabel || alt}
        </span>
        <span className="mt-1 text-[11px] tracking-[0.16em] text-[#A39E93] uppercase">
          MA Perfumes
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
