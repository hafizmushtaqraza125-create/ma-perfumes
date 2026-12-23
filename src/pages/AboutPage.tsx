import React from 'react';
import { ArrowRight, Award, Droplets, MapPin, ShieldCheck } from 'lucide-react';
import { BRAND, IMAGES } from '../constants';
import type { Route } from '../types';
import { LabeledPerfumeBottle } from '../components/LabeledPerfumeBottle';
import { BrandLogo } from '../components/BrandLogo';

interface AboutPageProps {
  onNavigate: (route: Route) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="animate-fade-in">
      {/* Editorial Story Hero */}
      <section className="border-b border-[#262420] bg-[#0e0e0e]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="mb-6 flex items-center gap-4">
                <BrandLogo size="xl" />
                <div>
                  <span className="block font-serif text-2xl font-semibold text-[#F5F2EA]">
                    {BRAND.name}
                  </span>
                  <span className="mt-0.5 block text-xs tracking-[0.14em] text-[#D4AF37] uppercase">
                    {BRAND.location}
                  </span>
                </div>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.1] text-[#F5F2EA]">
                Fine perfumery built on craft, patience, and honesty.
              </h1>
              <p className="mt-6 text-sm leading-relaxed text-[#C8C3B8]">
                Founded in {BRAND.location}, {BRAND.fullName} brings haute parfumerie quality
                directly to fragrance enthusiasts across Pakistan—without hollow claims or inflated
                department-store markups.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#A39E93]">
                Every Extrait de Parfum and Oud reserve is composed from high-grade aromatic oils,
                macerated carefully for smooth opening and long dry-down, and sealed inside thick
                glass bottles individually labeled with the exact fragrance name and volume.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="inline-flex h-11 items-center gap-2 bg-[#D4AF37] px-6 text-xs font-semibold tracking-[0.06em] text-[#0a0a0a] hover:bg-[#E6C766] transition-colors uppercase cursor-pointer"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex h-11 items-center border border-[#2f2c26] px-6 text-xs font-medium tracking-[0.06em] text-[#F5F2EA] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors uppercase cursor-pointer"
                >
                  Visit or Contact Us
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="mx-auto max-w-md overflow-hidden border border-[#262420] aspect-[3/4]">
                <LabeledPerfumeBottle
                  name="White Oud"
                  sizeLabel="100ml"
                  image={IMAGES.flaconObsidian}
                  category="Oud"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three House Standards */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.16em] text-[#D4AF37] uppercase">House Standards</p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#F5F2EA]">
            Built around three enduring promises.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="border border-[#262420] bg-[#141414] p-7">
            <Droplets className="h-6 w-6 text-[#D4AF37]" />
            <h3 className="mt-5 font-serif text-2xl font-medium text-[#F5F2EA]">
              01. Oil Concentration &amp; Longevity
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#A39E93]">
              Formulated specifically for warm coastal and continental climates in Pakistan. Expect
              balanced projection, refined top-to-base transition, and reliable 8–12+ hour longevity
              on skin.
            </p>
          </div>

          <div className="border border-[#262420] bg-[#141414] p-7">
            <Award className="h-6 w-6 text-[#D4AF37]" />
            <h3 className="mt-5 font-serif text-2xl font-medium text-[#F5F2EA]">
              02. Architectural Presentation
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#A39E93]">
              Weighted crystal and obsidian glass bottles, precision fine-mist atomizers, and clean
              labeled identity on every 30ml, 50ml, 100ml, and upcoming tester vial.
            </p>
          </div>

          <div className="border border-[#262420] bg-[#141414] p-7">
            <ShieldCheck className="h-6 w-6 text-[#D4AF37]" />
            <h3 className="mt-5 font-serif text-2xl font-medium text-[#F5F2EA]">
              03. Karachi Dispatch &amp; Care
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#A39E93]">
              Packed carefully in {BRAND.locationShort} with insured nationwide Cash on Delivery.
              If any bottle arrives damaged, our concierge arranges a prompt replacement.
            </p>
          </div>
        </div>
      </section>

      {/* Origin Band */}
      <section className="border-t border-[#262420] bg-[#0e0e0e]">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <p className="font-serif text-2xl sm:text-3xl italic leading-relaxed text-[#F5F2EA]">
            &ldquo;A fragrance is the quietest part of your attire—yet the memory people carry
            longest after you leave.&rdquo;
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs tracking-[0.16em] text-[#D4AF37] uppercase">
            <span>{BRAND.fullName}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              {BRAND.location}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
