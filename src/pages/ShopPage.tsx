import React, { useMemo, useState } from 'react';
import { PackagePlus, Plus, Search, SlidersHorizontal, X } from 'lucide-react';
import { BRAND, CATEGORIES } from '../constants';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types';
import { getDiscountedPrice } from '../utils/format';
import { ProductCard } from '../components/ProductCard';
import { BrandLogo } from '../components/BrandLogo';

interface ShopPageProps {
  onInspectProduct: (product: Product) => void;
  onNavigateTesters: () => void;
  onManageProducts: () => void;
  onAddProduct: () => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

export const ShopPage: React.FC<ShopPageProps> = ({
  onInspectProduct,
  onNavigateTesters,
  onManageProducts,
  onAddProduct,
}) => {
  const { products } = useStore();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    const matches = products.filter((product) => {
      if (category === 'Testers') {
        const hasTester = product.sizes.some(
          (s) =>
            s.label.toLowerCase().includes('5ml') || s.label.toLowerCase().includes('tester')
        );
        if (product.category !== 'Testers' && !hasTester) return false;
      } else if (category !== 'All' && product.category !== category) {
        return false;
      }

      if (!query) return true;
      return (
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.topNotes.toLowerCase().includes(query) ||
        product.baseNotes.toLowerCase().includes(query) ||
        (product.inspiredBy ?? '').toLowerCase().includes(query)
      );
    });

    const getSortPrice = (p: Product) => {
      const s50 = p.sizes.find((s) => s.label.toLowerCase().includes('50ml'));
      return getDiscountedPrice(s50?.price ?? p.sizes[0]?.price ?? 0);
    };

    const sorted = [...matches];
    if (sortBy === 'featured') {
      sorted.sort((a, b) => Number(b.bestseller) - Number(a.bestseller));
    } else if (sortBy === 'price-asc') {
      sorted.sort((a, b) => getSortPrice(a) - getSortPrice(b));
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => getSortPrice(b) - getSortPrice(a));
    } else if (sortBy === 'name-asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    }
    return sorted;
  }, [products, search, category, sortBy]);

  return (
    <div className="animate-fade-in">
      {/* Page Header with Official Crest Logo */}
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
                    {BRAND.locationShort} · Fine Extrait Collection
                  </span>
                </div>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#F5F2EA]">
                Luxury Fragrances
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A39E93]">
                Every bottle carries its exact name and selected volume on the glass label. Switch
                between 30ml, 50ml, and 100ml directly on each card.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onAddProduct}
                className="inline-flex h-10 items-center gap-2 bg-[#D4AF37] px-4 text-xs font-semibold tracking-[0.05em] text-[#0a0a0a] hover:bg-[#E6C766] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add New Product</span>
              </button>
              <button
                type="button"
                onClick={onManageProducts}
                className="inline-flex h-10 items-center gap-2 border border-[#D4AF37]/50 px-4 text-xs font-medium tracking-[0.05em] text-[#E6C766] hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors whitespace-nowrap cursor-pointer"
              >
                <PackagePlus className="h-3.5 w-3.5" />
                <span>Manage Products</span>
              </button>
              <button
                type="button"
                onClick={onNavigateTesters}
                className="inline-flex h-10 items-center border border-[#2f2c26] px-4 text-xs tracking-[0.05em] text-[#C8C3B8] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors whitespace-nowrap cursor-pointer"
              >
                Tester Bottles
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="border-b border-[#262420] bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="flex items-center gap-1 overflow-x-auto pb-1 lg:pb-0"
              role="tablist"
              aria-label="Filter fragrances by category"
            >
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`border px-4 py-2 text-xs font-medium tracking-[0.06em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0a0a0a]'
                        : 'border-[#262420] bg-[#141414] text-[#C8C3B8] hover:border-[#D4AF37]/50 hover:text-[#F5F2EA]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1 sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7F7A6F]" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search scent or note..."
                  aria-label="Search fragrances"
                  className="h-10 w-full border border-[#262420] bg-[#141414] pl-9 pr-8 text-xs text-[#F5F2EA] placeholder:text-[#7F7A6F] focus:border-[#D4AF37] focus:outline-none"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7F7A6F] hover:text-[#F5F2EA] cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="relative flex items-center">
                <SlidersHorizontal className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#7F7A6F]" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Sort fragrances"
                  className="h-10 appearance-none border border-[#262420] bg-[#141414] pl-9 pr-8 text-xs text-[#F5F2EA] focus:border-[#D4AF37] focus:outline-none cursor-pointer"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                </select>
              </div>
            </div>
          </div>

          <p className="mt-4 text-xs text-[#A39E93] tabular-nums">
            Showing {filteredProducts.length} of {products.length} fragrances
            {category !== 'All' ? ` in ${category}` : ''}
          </p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {filteredProducts.length === 0 ? (
          <div className="border border-[#262420] bg-[#141414] px-6 py-16 text-center">
            <BrandLogo size="md" className="mx-auto mb-4" />
            <h2 className="font-serif text-2xl text-[#F5F2EA]">
              {category === 'Testers'
                ? 'No tester bottles added yet'
                : 'No matching fragrances found'}
            </h2>
            <p className="mt-2 max-w-md mx-auto text-sm text-[#A39E93]">
              {category === 'Testers'
                ? 'When you add any tester bottle via Manage Products, its exact name and 5ml Tester label will appear automatically on the glass vial.'
                : 'Try clearing your search term or switching back to the All category.'}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {category === 'Testers' && (
                <button
                  type="button"
                  onClick={onManageProducts}
                  className="inline-flex h-10 items-center gap-2 bg-[#D4AF37] px-6 text-xs font-semibold text-[#0a0a0a] hover:bg-[#E6C766] transition-colors cursor-pointer"
                >
                  <PackagePlus className="h-3.5 w-3.5" />
                  <span>Add Tester Bottle</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setCategory('All');
                }}
                className="h-10 border border-[#D4AF37] px-6 text-xs font-medium text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0a0a0a] transition-colors cursor-pointer"
              >
                {category === 'Testers' ? 'View All Perfumes' : 'Reset Filters'}
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onInspect={onInspectProduct}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
