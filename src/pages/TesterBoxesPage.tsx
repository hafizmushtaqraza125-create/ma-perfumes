import React from 'react';
import { ArrowRight, MessageCircle, PackagePlus } from 'lucide-react';
import { BRAND, IMAGES } from '../constants';
import { useStore } from '../context/StoreContext';
import type { Product, Route } from '../types';
import { buildWhatsAppUrl } from '../utils/format';
import { BrandLogo } from '../components/BrandLogo';
import { ProductCard } from '../components/ProductCard';
import { LabeledPerfumeBottle } from '../components/LabeledPerfumeBottle';

interface TesterBoxesPageProps {
  onNavigate: (route: Route) => void;
  onManageProducts: () => void;
  onInspectProduct: (product: Product) => void;
}

export const TesterBoxesPage: React.FC<TesterBoxesPageProps> = ({
  onNavigate,
  onManageProducts,
  onInspectProduct,
}) => {
  const { products } = useStore();

  const testerProducts = products.filter(
    (p) =>
      p.category === 'Testers' ||
      p.sizes.some(
        (s) =>
          s.label.toLowerCase().includes('5ml') || s.label.toLowerCase().includes('tester')
      )
  );

  const waUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum *${BRAND.name} (${BRAND.locationShort})*, I would like to ask when your new 5ml tester bottles will be available.`
  );

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <section className="border-b border-[#262420] bg-[#0e0e0e]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="mb-4 flex items-center gap-3.5">
                <BrandLogo size="md" />
                <div>
                  <span className="block font-serif text-xl font-medium text-[#F5F2EA]">
                    {BRAND.name}
                  </span>
                  <span className="block text-xs tracking-[0.14em] text-[#D4AF37] uppercase">
                    {BRAND.locationShort} · Discovery &amp; Tester Line
                  </span>
                </div>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#F5F2EA]">
                Tester Bottles
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A39E93]">
                Every tester vial added through Product Management automatically displays its exact
                perfume name and <span className="text-[#E6C766]">5 ML TESTER</span> label right
                on the glass spray atomizer.
              </p>
            </div>

            <button
              type="button"
              onClick={onManageProducts}
              className="inline-flex h-10 self-start items-center gap-2 bg-[#D4AF37] px-5 text-xs font-semibold tracking-[0.06em] text-[#0a0a0a] hover:bg-[#E6C766] transition-colors whitespace-nowrap cursor-pointer md:self-auto"
            >
              <PackagePlus className="h-3.5 w-3.5" />
              <span>Add / Manage Testers</span>
            </button>
          </div>
        </div>
      </section>

      {/* Dynamic Tester Products or Clean Empty State with Non-Purchasable Vial Label Preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {testerProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {testerProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onInspect={onInspectProduct}
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 items-stretch overflow-hidden border border-[#262420] bg-[#141414] lg:grid-cols-12">
            <div className="lg:col-span-5 aspect-[3/4] sm:aspect-[4/3] lg:aspect-auto bg-[#0c0c0c]">
              <LabeledPerfumeBottle
                name="Your Scent Name"
                sizeLabel="5ml Tester"
                image={IMAGES.flaconTester}
                category="Testers"
              />
            </div>

            <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-7">
              <BrandLogo size="md" />
              <p className="mt-5 text-xs tracking-[0.16em] text-[#D4AF37] uppercase">
                Ready for Your Tester Lineup
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#F5F2EA]">
                No tester bottles added yet
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A39E93]">
                This section is kept clear so you can add your own tester bottles later. Whenever
                you create a product under the <span className="text-[#E6C766]">Testers</span>{' '}
                category or add a <span className="text-[#E6C766]">5ml Tester</span> size inside
                Manage Products, its exact name and volume automatically print onto the glass vial
                shown here.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onManageProducts}
                  className="inline-flex h-11 items-center gap-2 bg-[#D4AF37] px-6 text-xs font-semibold tracking-[0.06em] text-[#0a0a0a] hover:bg-[#E6C766] transition-colors uppercase cursor-pointer"
                >
                  <PackagePlus className="h-4 w-4" />
                  <span>Add New Tester</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="inline-flex h-11 items-center gap-2 border border-[#2f2c26] px-6 text-xs font-medium tracking-[0.06em] text-[#F5F2EA] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors uppercase cursor-pointer"
                >
                  <span>Shop Full Bottles</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 border border-[#2f2c26] px-5 text-xs font-medium text-[#C8C3B8] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
