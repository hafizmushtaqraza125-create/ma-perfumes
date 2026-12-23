import React from 'react';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND } from '../constants';
import type { Route } from '../types';
import { buildWhatsAppUrl } from '../utils/format';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (route: Route) => void;
  onManageProducts: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onManageProducts }) => {
  const waUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum ${BRAND.name} (${BRAND.locationShort}), I would like to inquire about your perfume collection.`
  );

  return (
    <footer className="border-t border-[#262420] bg-[#0a0a0a] text-[#C8C3B8]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-4 text-left group cursor-pointer"
            >
              <BrandLogo size="lg" />
              <div>
                <span className="block font-serif text-3xl font-semibold tracking-[0.04em] text-[#F5F2EA] group-hover:text-[#D4AF37] transition-colors">
                  {BRAND.name}
                </span>
                <span className="mt-0.5 block text-xs tracking-[0.12em] text-[#D4AF37]">
                  {BRAND.fullName}
                </span>
              </div>
            </button>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#A39E93]">
              Fine Extrait de Parfum house based in {BRAND.location}. Crafted for lasting presence
              in Pakistan&apos;s climate—individually labeled in 30ml, 50ml, and 100ml flacons with
              Cash on Delivery nationwide.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-[#A39E93]">
              <span>Cash on Delivery</span>
              <span aria-hidden="true">·</span>
              <span>EasyPaisa &amp; JazzCash</span>
              <span aria-hidden="true">·</span>
              <span>Nationwide Dispatch</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#F5F2EA] uppercase">
              Collections
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { label: 'Home', route: 'home' as Route },
                { label: 'Shop All Fragrances', route: 'shop' as Route },
                { label: 'Tester Bottles', route: 'testers' as Route },
                { label: 'Bag & Checkout', route: 'checkout' as Route },
                { label: 'About Us', route: 'about' as Route },
                { label: 'Contact Us', route: 'contact' as Route },
              ].map((link) => (
                <li key={link.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.route)}
                    className="text-[#A39E93] hover:text-[#D4AF37] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Concierge Contact Column */}
          <div className="md:col-span-4">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#F5F2EA] uppercase">
              Private Concierge
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href={BRAND.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-3 text-[#C8C3B8] hover:text-[#D4AF37] transition-colors"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                  <span>{BRAND.location}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.phoneTel}
                  className="inline-flex items-center gap-3 text-[#C8C3B8] hover:text-[#D4AF37] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#D4AF37]" />
                  <span className="tabular-nums">{BRAND.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-[#C8C3B8] hover:text-[#D4AF37] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#D4AF37]" />
                  <span>WhatsApp ({BRAND.phoneDisplay})</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.emailHref}
                  className="inline-flex items-center gap-3 text-[#C8C3B8] hover:text-[#D4AF37] transition-colors break-all"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                  <span>{BRAND.email}</span>
                </a>
              </li>
            </ul>
            <p className="mt-6 text-xs text-[#A39E93]">{BRAND.hours}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#1f1d1a] pt-8 text-xs text-[#8C877C] sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {BRAND.fullName} · {BRAND.locationShort}. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              Exchange Policy
            </button>
            <button
              type="button"
              onClick={onManageProducts}
              className="text-[#D4AF37] hover:text-[#F5F2EA] transition-colors cursor-pointer"
            >
              Manage Products
            </button>
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="text-[#8C877C] hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              Admin
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
