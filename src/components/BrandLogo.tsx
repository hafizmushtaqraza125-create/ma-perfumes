import React from 'react';
import { BRAND, IMAGES } from '../constants';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'h-10 w-10',
  md: 'h-14 w-14',
  lg: 'h-20 w-20',
  xl: 'h-28 w-28 sm:h-32 sm:w-32',
};

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'sm', className = '' }) => {
  return (
    <span
      className={`relative inline-flex shrink-0 overflow-hidden rounded-full border border-[#D4AF37]/60 bg-[#0c1522] shadow-sm ${SIZE_CLASSES[size]} ${className}`}
    >
      <img
        src={IMAGES.logo}
        alt={`${BRAND.name} official crest logo`}
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover object-center scale-[1.6] select-none"
        draggable={false}
      />
    </span>
  );
};
