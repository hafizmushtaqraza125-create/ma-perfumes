import React from 'react';
import { IMAGES } from '../constants';
import { normalizeSizePrintLabel } from '../utils/format';
import { SafeImage } from './SafeImage';

interface LabeledPerfumeBottleProps {
  name: string;
  sizeLabel: string;
  image: string;
  category?: string;
  className?: string;
  compact?: boolean;
  isHero?: boolean;
}

interface LabelGeometry {
  top: string;
  left: string;
  width: string;
  height: string;
  theme: 'obsidian' | 'navy' | 'ivory' | 'champagne' | 'tester';
}

const KNOWN_GEOMETRY: Record<string, LabelGeometry> = {
  [IMAGES.flaconObsidian]: {
    top: '40%',
    left: '50%',
    width: '36%',
    height: '29%',
    theme: 'obsidian',
  },
  [IMAGES.flaconCobalt]: {
    top: '44%',
    left: '50%',
    width: '39%',
    height: '29%',
    theme: 'navy',
  },
  [IMAGES.flaconAmberOud]: {
    top: '42%',
    left: '50%',
    width: '41%',
    height: '28%',
    theme: 'ivory',
  },
  [IMAGES.flaconCrystalWomen]: {
    top: '44.5%',
    left: '50%',
    width: '36.5%',
    height: '27.5%',
    theme: 'champagne',
  },
  [IMAGES.flaconHoney]: {
    top: '42%',
    left: '50%',
    width: '36%',
    height: '27%',
    theme: 'ivory',
  },
  [IMAGES.flaconTester]: {
    top: '44%',
    left: '50%',
    width: '14.5%',
    height: '33%',
    theme: 'tester',
  },
};

function getFallbackTheme(name: string): LabelGeometry['theme'] {
  const n = name.toLowerCase();
  if (n.includes('oud') || n.includes('khamrah') || n.includes('mademoiselle')) return 'ivory';
  if (n.includes('bleu') || n.includes('sauvage') || n.includes('office') || n.includes('eros'))
    return 'navy';
  return 'obsidian';
}

function getThemeClasses(theme: LabelGeometry['theme']) {
  switch (theme) {
    case 'navy':
      return {
        panel:
          'bg-gradient-to-b from-[#0b1320]/96 via-[#0d1726]/97 to-[#09101b]/98 border border-[#D4AF37]/45 shadow-[0_6px_18px_rgba(0,0,0,0.55),inset_0_0_0_1px_rgba(255,255,255,0.05)]',
        brand: 'text-[#D4AF37]',
        name: 'text-[#F6F2E8]',
        meta: 'text-[#C8C2B4]',
        divider: 'bg-[#D4AF37]/50',
      };
    case 'ivory':
      return {
        panel:
          'bg-gradient-to-b from-[#f5efe2]/97 via-[#eee6d6]/97 to-[#e5dbc8]/98 border border-[#9C8230]/55 shadow-[0_6px_18px_rgba(0,0,0,0.45),inset_0_0_0_1px_rgba(255,255,255,0.6)]',
        brand: 'text-[#7A6320]',
        name: 'text-[#181512]',
        meta: 'text-[#4D4538]',
        divider: 'bg-[#8F7425]/55',
      };
    case 'champagne':
      return {
        panel:
          'bg-gradient-to-b from-[#f7efe6]/94 via-[#f2e7dc]/95 to-[#e8dacb]/96 border border-[#B09250]/45 shadow-[0_4px_14px_rgba(40,25,10,0.18),inset_0_0_0_1px_rgba(255,255,255,0.55)]',
        brand: 'text-[#846A2B]',
        name: 'text-[#1C1814]',
        meta: 'text-[#544A3D]',
        divider: 'bg-[#A68940]/50',
      };
    case 'tester':
    case 'obsidian':
    default:
      return {
        panel:
          'bg-gradient-to-b from-[#131210]/96 via-[#0d0c0b]/98 to-[#0a0908]/98 border border-[#D4AF37]/55 shadow-[0_6px_20px_rgba(0,0,0,0.65),inset_0_0_0_1px_rgba(212,175,55,0.12)]',
        brand: 'text-[#D4AF37]',
        name: 'text-[#F6F2E8]',
        meta: 'text-[#C9C2B2]',
        divider: 'bg-[#D4AF37]/55',
      };
  }
}

export const LabeledPerfumeBottle: React.FC<LabeledPerfumeBottleProps> = ({
  name,
  sizeLabel,
  image,
  category,
  className = '',
  compact = false,
  isHero = false,
}) => {
  const isTester =
    category === 'Testers' ||
    sizeLabel.toLowerCase().includes('tester') ||
    sizeLabel.toLowerCase().includes('5ml');

  const displaySrc = isTester ? IMAGES.flaconTester : image;
  const printSize = normalizeSizePrintLabel(sizeLabel);

  // Use calibrated hero bottle geometry when rendering on the campaign banner
  if (isHero) {
    return (
      <div className={`relative h-full w-full overflow-hidden ${className}`}>
        <SafeImage
          src={IMAGES.hero}
          alt={`MA Perfumes ${name} ${sizeLabel}`}
          fallbackLabel={name}
          className="h-full w-full object-cover object-center"
        />
        {/* Subtle studio label anchored to the exact front face of the hero flacon */}
        <div
          className="pointer-events-none hidden lg:flex absolute flex-col items-center justify-center px-3 py-4 text-center bg-gradient-to-b from-[#141311]/95 via-[#0c0b0a]/97 to-[#090807]/98 border border-[#D4AF37]/55 shadow-[0_8px_28px_rgba(0,0,0,0.75)]"
          style={{
            left: '67.6%',
            top: '44%',
            width: '10.6%',
            height: '20.5%',
            transform: 'translate(-50%, 0)',
          }}
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.06] to-white/[0.12]" />
          <span className="relative text-[8px] font-semibold tracking-[0.26em] text-[#D4AF37] uppercase leading-none">
            MA Perfumes
          </span>
          <span className="relative my-2 h-px w-6 bg-[#D4AF37]/55" />
          <span className="relative font-serif text-[15px] font-semibold leading-[1.1] tracking-[0.04em] text-[#F6F2E8] uppercase">
            {name}
          </span>
          <span className="relative mt-2 text-[7px] tracking-[0.18em] text-[#C9C2B2] uppercase">
            Extrait · {printSize}
          </span>
        </div>
      </div>
    );
  }

  const geo = KNOWN_GEOMETRY[displaySrc];
  const theme = geo?.theme ?? getFallbackTheme(name);
  const styles = getThemeClasses(theme);

  // For custom user-uploaded images (not in our studio library), show the photo cleanly with an elegant bottom-centered gold boutique plaque
  const isCustomUpload = !geo;

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#0c0c0c] ${className}`}>
      <SafeImage
        src={displaySrc}
        alt={`MA Perfumes ${name} ${sizeLabel}`}
        fallbackLabel={name}
        className="h-full w-full object-cover object-center"
      />

      {isTester && !compact ? (
        /* Realistic horizontal wrap-around label across slender 5ml glass tester vial */
        <div
          className="pointer-events-none absolute flex flex-col items-center justify-center text-center bg-gradient-to-b from-[#131210]/96 via-[#0d0c0b]/98 to-[#090807]/98 border border-[#D4AF37]/60 shadow-[0_6px_18px_rgba(0,0,0,0.72)] px-2.5 py-2"
          style={{
            top: '56%',
            left: '50%',
            width: '54%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/20 via-white/[0.08] to-black/25" />
          <span className="relative text-[7px] font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
            MA Perfumes
          </span>
          <span className="relative mt-1 font-serif text-[13px] font-semibold leading-[1.08] tracking-[0.03em] text-[#F6F2E8] uppercase line-clamp-2">
            {name}
          </span>
          <span className="relative my-1 h-px w-8 bg-[#D4AF37]/50" />
          <span className="relative text-[7.5px] font-medium tracking-[0.18em] text-[#E6C766] uppercase tabular-nums">
            {printSize}
          </span>
        </div>
      ) : isCustomUpload ? (
        !compact && (
          <div className="pointer-events-none absolute inset-x-3 bottom-3 bg-[#0a0a0a]/88 backdrop-blur-sm border border-[#D4AF37]/45 px-3 py-2 text-center">
            <span className="block text-[7.5px] tracking-[0.22em] text-[#D4AF37] uppercase">
              MA Perfumes
            </span>
            <span className="mt-0.5 block truncate font-serif text-sm font-semibold text-[#F6F2EA] uppercase">
              {name}
            </span>
            <span className="block text-[7.5px] tracking-[0.16em] text-[#C8C3B8] uppercase tabular-nums">
              Extrait · {printSize}
            </span>
          </div>
        )
      ) : (
        /* Physically anchored front-face boutique label matching the exact glass silhouette */
        <div
          className={`pointer-events-none absolute flex flex-col items-center justify-center text-center overflow-hidden ${styles.panel} ${
            compact ? 'px-1 py-1' : 'px-2.5 py-3'
          }`}
          style={{
            top: geo.top,
            left: geo.left,
            width: geo.width,
            height: geo.height,
            transform: 'translate(-50%, 0)',
          }}
        >
          {/* Specular glass reflection sheen across label */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/[0.12] via-transparent to-white/[0.13]" />

          {!compact ? (
            <>
              <span
                className={`relative text-[7px] sm:text-[7.5px] font-semibold tracking-[0.22em] uppercase leading-none ${styles.brand}`}
              >
                MA Perfumes
              </span>
              <span className={`relative my-1.5 h-px w-6 ${styles.divider}`} />
              <span
                className={`relative font-serif font-semibold leading-[1.06] tracking-[0.025em] uppercase line-clamp-3 ${styles.name} ${
                  name.length > 18
                    ? 'text-[11px] sm:text-[11.5px]'
                    : name.length > 13
                    ? 'text-[12.5px] sm:text-[13px]'
                    : 'text-[14px] sm:text-[15px]'
                }`}
              >
                {name}
              </span>
              <span className={`relative mt-1.5 h-px w-4 opacity-70 ${styles.divider}`} />
              <span
                className={`relative mt-1 text-[6.5px] sm:text-[7px] tracking-[0.16em] uppercase leading-tight ${styles.meta}`}
              >
                Extrait de Parfum
              </span>
              <span
                className={`relative mt-0.5 text-[7.5px] sm:text-[8px] font-semibold tracking-[0.18em] uppercase tabular-nums ${styles.brand}`}
              >
                {printSize}
              </span>
            </>
          ) : (
            <span
              className={`relative font-serif text-[7px] font-semibold leading-none uppercase line-clamp-2 ${styles.name}`}
            >
              {name}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
