import React, { useCallback, useEffect, useState } from 'react';
import { BrandLogo } from './BrandLogo';
import { BRAND } from '../constants';

interface SparkConfig {
  id: string;
  tx: string;
  ty: string;
  size: string;
  color: string;
  delay: string;
}

function buildRadialSparks(
  prefix: string,
  count: number,
  minRadius: number,
  maxRadius: number,
  baseDelayMs: number
): SparkConfig[] {
  const palette = ['#F5E4A4', '#E6C766', '#D4AF37', '#FFF6D6'];
  return Array.from({ length: count }, (_, i) => {
    const angle = (Math.PI * 2 * i) / count + (i % 2 === 0 ? 0.08 : -0.06);
    const radius = i % 2 === 0 ? maxRadius : minRadius;
    const x = Math.round(Math.cos(angle) * radius);
    const y = Math.round(Math.sin(angle) * radius);
    return {
      id: `${prefix}-${i}`,
      tx: `${x}px`,
      ty: `${y}px`,
      size: i % 3 === 0 ? '5px' : '3.5px',
      color: palette[i % palette.length],
      delay: `${baseDelayMs + (i % 3) * 35}ms`,
    };
  });
}

const CENTER_SPARKS = buildRadialSparks('c', 12, 58, 96, 80);
const LEFT_SPARKS = buildRadialSparks('l', 8, 34, 58, 260);
const RIGHT_SPARKS = buildRadialSparks('r', 8, 36, 62, 390);

// Plays once per fresh page load so internal navigation back to Home stays instant
let hasPlayedWelcomeIntro = false;

export const WelcomeOverlay: React.FC = () => {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>(() =>
    hasPlayedWelcomeIntro ? 'done' : 'visible'
  );

  const dismiss = useCallback(() => {
    setPhase((prev) => (prev === 'visible' ? 'fading' : prev));
  }, []);

  useEffect(() => {
    if (phase === 'done') return;

    hasPlayedWelcomeIntro = true;

    const fadeTimer = window.setTimeout(() => {
      setPhase((prev) => (prev === 'visible' ? 'fading' : prev));
    }, 1550);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        dismiss();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(fadeTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [dismiss, phase]);

  useEffect(() => {
    if (phase !== 'fading') return;
    const unmountTimer = window.setTimeout(() => {
      setPhase('done');
    }, 440);
    return () => window.clearTimeout(unmountTimer);
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      role="dialog"
      aria-label="Welcome to MA Perfumes"
      onClick={dismiss}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#0a0a0a] px-6 text-center transition-all duration-[420ms] ease-out cursor-pointer select-none ${
        phase === 'fading' ? 'opacity-0 scale-[1.02] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Subtle warm radial ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.14)_0%,rgba(212,175,55,0.04)_32%,rgba(10,10,10,0)_68%)]"
      />

      {/* Side sparkle burst anchors */}
      <div aria-hidden="true" className="pointer-events-none absolute left-[22%] top-[30%] h-0 w-0">
        <span
          className="animate-ma-ring absolute left-0 top-0 h-16 w-16 rounded-full border border-[#E6C766]/55"
          style={{ '--delay': '260ms' } as React.CSSProperties}
        />
        {LEFT_SPARKS.map((s) => (
          <span
            key={s.id}
            className="animate-ma-spark absolute left-0 top-0 rounded-full"
            style={
              {
                width: s.size,
                height: s.size,
                backgroundColor: s.color,
                boxShadow: `0 0 8px ${s.color}`,
                '--tx': s.tx,
                '--ty': s.ty,
                '--delay': s.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute right-[20%] top-[28%] h-0 w-0">
        <span
          className="animate-ma-ring absolute left-0 top-0 h-16 w-16 rounded-full border border-[#D4AF37]/55"
          style={{ '--delay': '390ms' } as React.CSSProperties}
        />
        {RIGHT_SPARKS.map((s) => (
          <span
            key={s.id}
            className="animate-ma-spark absolute left-0 top-0 rounded-full"
            style={
              {
                width: s.size,
                height: s.size,
                backgroundColor: s.color,
                boxShadow: `0 0 8px ${s.color}`,
                '--tx': s.tx,
                '--ty': s.ty,
                '--delay': s.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Central crest + firecracker sparkle burst */}
      <div className="relative flex flex-col items-center">
        <div className="relative flex items-center justify-center">
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-0 w-0">
            <span
              className="animate-ma-ring absolute left-0 top-0 h-28 w-28 rounded-full border border-[#E6C766]/65 sm:h-32 sm:w-32"
              style={{ '--delay': '60ms' } as React.CSSProperties}
            />
            {CENTER_SPARKS.map((s) => (
              <span
                key={s.id}
                className="animate-ma-spark absolute left-0 top-0 rounded-full"
                style={
                  {
                    width: s.size,
                    height: s.size,
                    backgroundColor: s.color,
                    boxShadow: `0 0 10px ${s.color}`,
                    '--tx': s.tx,
                    '--ty': s.ty,
                    '--delay': s.delay,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>

          <div className="animate-welcome-logo relative z-10">
            <BrandLogo size="lg" />
          </div>
        </div>

        <h1
          className="animate-welcome-text mt-7 font-serif font-medium text-[#F5F2EA]"
          style={{ fontSize: 'clamp(1.95rem, 5.2vw, 3.65rem)', lineHeight: 1.08 }}
        >
          Welcome to <span className="text-[#E6C766]">MA Perfumes</span>
        </h1>

        <span
          aria-hidden="true"
          className="animate-welcome-line mt-4 block h-px w-28 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
        />

        <p className="animate-welcome-subtitle mt-3.5 text-[11px] tracking-[0.22em] text-[#A39E93] uppercase sm:text-xs">
          {BRAND.tagline}
        </p>
      </div>

      <span className="absolute bottom-7 text-[10px] tracking-[0.16em] text-[#6E6A60] uppercase sm:bottom-9">
        Tap anywhere to enter
      </span>
    </div>
  );
};
