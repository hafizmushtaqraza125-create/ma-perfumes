import React, { useMemo } from 'react';
import { ArrowRight, Clock, MapPin, MessageCircle, Package, Plus, Truck } from 'lucide-react';
import { BRAND, IMAGES } from '../constants';
import { useStore } from '../context/StoreContext';
import type { Product, Route } from '../types';
import { ProductCard } from '../components/ProductCard';
import { LabeledPerfumeBottle } from '../components/LabeledPerfumeBottle';
import { BrandLogo } from '../components/BrandLogo';
import { DeliveryPaymentSection } from '../components/DeliveryPaymentSection';
import { WelcomeOverlay } from '../components/WelcomeOverlay';
import { buildWhatsAppUrl } from '../utils/format';

interface HomePageProps {
  onNavigate: (route: Route) => void;
  onInspectProduct: (product: Product) => void;
  onManageProducts: () => void;
  onAddProduct: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onInspectProduct,
  onManageProducts,
  onAddProduct,
}) => {
  const { products } = useStore();

  const bestsellers = useMemo(() => {
    const marked = products.filter((p) => p.bestseller);
    return (marked.length >= 3 ? marked : products).slice(0, 6);
  }, [products]);

  const giftInquiryUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum *${BRAND.name} (${BRAND.locationShort})*, I would like to inquire about signature fragrances or custom gift orders.`
  );

  return (
    <div className="animate-fade-in">
      <WelcomeOverlay />
      {/* 1. Luxury Campaign Hero — Labeled White Oud 100ml Bottle & Nazimabad, Karachi Provenance */}
      <section className="relative overflow-hidden border-b border-[#262420] bg-[#0a0a0a]">
        <div className="relative min-h-[72vh] lg:min-h-[82vh] flex items-center">
          <div className="absolute inset-0">
            <LabeledPerfumeBottle
              name="White Oud"
              sizeLabel="100ml"
              image={IMAGES.hero}
              isHero
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/96 via-[#0a0a0a]/72 to-[#0a0a0a]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/30" />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="max-w-xl">
              <div className="mb-6 flex items-center gap-4">
                <BrandLogo size="lg" />
                <div>
                  <span className="block font-serif text-2xl sm:text-3xl font-semibold tracking-[0.04em] text-[#F5F2EA]">
                    {BRAND.name}
                  </span>
                  <span className="mt-0.5 block text-xs tracking-[0.14em] text-[#D4AF37] uppercase">
                    {BRAND.location}
                  </span>
                </div>
              </div>

              <h1
                className="font-serif font-medium leading-[1.06] text-[#F5F2EA]"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)' }}
              >
                Unmistakable presence in every lasting note.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#C8C3B8] max-w-lg">
                Fine Extrait de Parfum and reserve oud blends bottled in 30ml, 50ml, and 100ml
                heavy glass flacons—individually labeled and dispatched from {BRAND.locationShort}{' '}
                across Pakistan.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="inline-flex h-12 items-center gap-2.5 bg-[#D4AF37] px-7 text-xs font-semibold tracking-[0.08em] text-[#0a0a0a] transition-colors hover:bg-[#E6C766] whitespace-nowrap cursor-pointer uppercase"
                >
                  <span>Shop Collection</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex h-12 items-center gap-2.5 border border-[#F5F2EA]/35 bg-[#0a0a0a]/40 px-7 text-xs font-medium tracking-[0.08em] text-[#F5F2EA] backdrop-blur-sm transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] whitespace-nowrap cursor-pointer uppercase"
                >
                  Our House Story
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust Strip */}
      <section className="border-b border-[#262420] bg-[#0e0e0e]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            <div className="flex items-start gap-4">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
              <div>
                <h2 className="font-sans text-sm font-semibold text-[#F5F2EA]">
                  Long-Lasting Extrait Oils
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#A39E93]">
                  High-concentration formulations crafted for Pakistan&apos;s climate—8–12+ hours on
                  skin and enduring projection on fabric.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 md:border-l md:border-[#262420] md:pl-8">
              <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
              <div>
                <h2 className="font-sans text-sm font-semibold text-[#F5F2EA]">
                  Dispatched from {BRAND.locationShort}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#A39E93]">
                  Fast Karachi riders and nationwide Cash on Delivery across Pakistan. EasyPaisa,
                  JazzCash, and Bank Transfer accepted.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 md:border-l md:border-[#262420] md:pl-8">
              <Package className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
              <div>
                <h2 className="font-sans text-sm font-semibold text-[#F5F2EA]">
                  Individually Labeled Glass Flacons
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#A39E93]">
                  Heavy architectural glass bottles finished with custom printed labels for every
                  scent name and volume.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Signature Bestsellers */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-[#262420] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs tracking-[0.16em] text-[#D4AF37] uppercase">
              Curated Signatures
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#F5F2EA]">
              Bestselling Fragrances
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onAddProduct}
              className="inline-flex h-10 items-center gap-1.5 border border-[#D4AF37]/50 px-4 text-xs font-medium tracking-[0.06em] text-[#E6C766] hover:bg-[#D4AF37] hover:text-[#0a0a0a] transition-colors uppercase cursor-pointer whitespace-nowrap"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Product</span>
            </button>
            <button
              type="button"
              onClick={onManageProducts}
              className="inline-flex h-10 items-center gap-1.5 border border-[#2f2c26] px-4 text-xs font-medium tracking-[0.06em] text-[#C8C3B8] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors uppercase cursor-pointer whitespace-nowrap"
            >
              <span>Manage Products</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-[#D4AF37] hover:text-[#F5F2EA] transition-colors uppercase cursor-pointer whitespace-nowrap"
            >
              <span>View All {products.length} Scents</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {bestsellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onInspect={onInspectProduct}
            />
          ))}
        </div>
      </section>

      {/* 4. Craftsmanship & Nazimabad, Karachi Atelier Spotlight */}
      <section className="border-t border-[#262420] bg-[#101010]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch overflow-hidden border border-[#262420] bg-[#141414] lg:grid-cols-12">
            <div className="lg:col-span-6 aspect-[3/4] sm:aspect-[4/3] lg:aspect-auto">
              <LabeledPerfumeBottle
                name="Lattafa Khamrah"
                sizeLabel="100ml"
                image={IMAGES.flaconAmberOud}
                category="Unisex"
              />
            </div>

            <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-6">
              <div className="mb-4 flex items-center gap-3">
                <BrandLogo size="sm" />
                <p className="text-xs tracking-[0.16em] text-[#D4AF37] uppercase">
                  Atelier Standards
                </p>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium leading-tight text-[#F5F2EA]">
                Every bottle carries its exact name, concentration, and volume.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A39E93]">
                From our studio in {BRAND.location}, every 30ml, 50ml, and 100ml bottle is bottled
                to order, checked for fine-mist atomizer performance, and cushioned inside matte
                black-and-gold gift packaging for nationwide Cash on Delivery.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4 border-y border-[#262420] py-4 text-xs text-[#C8C3B8]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                  {BRAND.locationShort}
                </span>
                <span aria-hidden="true">·</span>
                <span>30ml · 50ml · 100ml</span>
                <span aria-hidden="true">·</span>
                <span>Insured COD</span>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="inline-flex h-12 items-center gap-2 bg-[#D4AF37] px-6 text-xs font-semibold tracking-[0.08em] text-[#0a0a0a] transition-colors hover:bg-[#E6C766] uppercase cursor-pointer whitespace-nowrap"
                >
                  <span>Browse Full Catalog</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={giftInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 border border-[#2f2c26] px-6 text-xs font-medium tracking-[0.08em] text-[#F5F2EA] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] uppercase whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Concierge</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Delivery & Payment Options */}
      <DeliveryPaymentSection onStartOrder={() => onNavigate('checkout')} />
    </div>
  );
};
