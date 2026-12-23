import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BRAND } from '../constants';
import { useStore } from '../context/StoreContext';
import type { Route } from '../types';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  route: Route;
  onNavigate: (route: Route) => void;
}

const NAV_ITEMS: { label: string; route: Route }[] = [
  { label: 'Home', route: 'home' },
  { label: 'Shop', route: 'shop' },
  { label: 'Tester Bottles', route: 'testers' },
  { label: 'About', route: 'about' },
  { label: 'Contact', route: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ route, onNavigate }) => {
  const { cartCount } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (target: Route) => {
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#262420]">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Official Crest Logo + Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="inline-flex items-center gap-3 font-serif text-2xl font-semibold tracking-[0.04em] text-[#F5F2EA] hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <BrandLogo size="sm" />
          <span>{BRAND.name}</span>
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-[13px] tracking-[0.05em]"
        >
          {NAV_ITEMS.map((item) => {
            const active = route === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active ? 'text-[#D4AF37]' : 'text-[#C8C3B8] hover:text-[#F5F2EA]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#D4AF37] transition-transform duration-200 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary action (Bag) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('checkout')}
            className={`inline-flex items-center gap-2 border px-4 py-2 text-[12px] font-medium tracking-[0.06em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              route === 'checkout'
                ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0a0a0a]'
                : 'border-[#D4AF37]/50 text-[#F5F2EA] hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0a0a0a]'
            }`}
            aria-label={`Shopping bag with ${cartCount} items`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Bag</span>
            <span className="tabular-nums">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center border border-[#262420] text-[#F5F2EA] hover:border-[#D4AF37] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#262420] bg-[#0e0e0e] px-4 py-4 animate-fade-in"
        >
          <div className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = route === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`flex h-11 items-center justify-between px-3 text-left text-sm transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1a1814] text-[#D4AF37]'
                      : 'text-[#C8C3B8] hover:bg-[#141414] hover:text-[#F5F2EA]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="text-xs text-[#D4AF37]">Active</span>}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
};
