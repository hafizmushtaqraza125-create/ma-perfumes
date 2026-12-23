import React, { useMemo, useState } from 'react';
import { MessageCircle, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types';
import {
  buildProductWhatsAppMessage,
  buildWhatsAppUrl,
  formatPKR,
  getDiscountedPrice,
} from '../utils/format';
import { LabeledPerfumeBottle } from './LabeledPerfumeBottle';

interface ProductCardProps {
  product: Product;
  onInspect: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onInspect }) => {
  const { addToCart } = useStore();
  const defaultSizeIdx = useMemo(() => {
    const idx50 = product.sizes.findIndex((s) => s.label.toLowerCase().includes('50ml'));
    return idx50 >= 0 ? idx50 : 0;
  }, [product.sizes]);

  const [selectedIdx, setSelectedIdx] = useState(defaultSizeIdx);
  const safeIdx = selectedIdx < product.sizes.length ? selectedIdx : 0;
  const selectedSize = product.sizes[safeIdx] ?? product.sizes[0];
  const price = getDiscountedPrice(selectedSize?.price ?? 0);

  const handleAddToCart = () => {
    if (!selectedSize || !product.inStock) return;
    addToCart({
      key: `${product.id}::${selectedSize.label}`,
      productId: product.id,
      name: product.name,
      category: product.category,
      sizeLabel: selectedSize.label,
      unitPrice: selectedSize.price,
      salePrice: price,
      image: product.image,
    });
  };

  const whatsappHref = buildWhatsAppUrl(
    buildProductWhatsAppMessage(product.name, selectedSize?.label ?? '50ml', price, 1)
  );

  return (
    <article className="group flex h-full flex-col bg-[#141414] border border-[#262420] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37]/45">
      {/* Uniform 3:4 realistic bottle frame with exact matching perfume name & size label */}
      <button
        type="button"
        onClick={() => onInspect(product)}
        className="relative block aspect-[3/4] w-full overflow-hidden bg-[#0c0c0c] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]"
      >
        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          <LabeledPerfumeBottle
            name={product.name}
            sizeLabel={selectedSize?.label ?? '50ml'}
            image={product.image}
            category={product.category}
          />
        </div>
        {(product.bestseller || !product.inStock) && (
          <span className="pointer-events-none absolute top-3 left-3 bg-[#0a0a0a]/85 backdrop-blur-sm border border-[#D4AF37]/35 px-2.5 py-1 text-[11px] tracking-[0.08em] text-[#E6C766]">
            {product.inStock ? 'Signature' : 'Sold Out'}
          </span>
        )}
      </button>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-[11px] tracking-[0.12em] text-[#A39E93] uppercase">
          <span>{product.category}</span>
          <span aria-hidden="true">·</span>
          <span>{product.longevity}</span>
        </div>

        <button
          type="button"
          onClick={() => onInspect(product)}
          className="mt-2 text-left cursor-pointer focus-visible:outline-none focus-visible:underline"
        >
          <h3 className="font-serif text-2xl font-medium leading-snug text-[#F5F2EA] group-hover:text-[#D4AF37] transition-colors">
            {product.name}
          </h3>
        </button>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#A39E93]">
          {product.description}
        </p>

        {/* Interactive Size Selector — updates BOTH bottle label and PKR price live */}
        <div
          className="mt-4 flex flex-wrap gap-1.5"
          role="group"
          aria-label={`Select size for ${product.name}`}
        >
          {product.sizes.map((size, idx) => {
            const active = idx === safeIdx;
            return (
              <button
                key={size.label}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`border px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#E6C766]'
                    : 'border-[#262420] bg-[#0f0f0f] text-[#A39E93] hover:border-[#D4AF37]/40 hover:text-[#F5F2EA]'
                }`}
              >
                {size.label}
              </button>
            );
          })}
        </div>

        {/* Clean Price & Actions */}
        <div className="mt-auto pt-5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-lg font-semibold text-[#F5F2EA] tabular-nums">
              {formatPKR(price)}
            </span>
            <span className="text-[11px] text-[#8C877C] uppercase tracking-[0.06em]">
              {selectedSize?.label}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="inline-flex h-10 items-center justify-center gap-2 bg-[#D4AF37] px-3 text-xs font-semibold tracking-[0.04em] text-[#0a0a0a] transition-colors hover:bg-[#E6C766] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap cursor-pointer"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>{product.inStock ? 'Add to Bag' : 'Out of Stock'}</span>
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center gap-1.5 border border-[#2f2c26] bg-transparent px-3 text-xs font-medium text-[#F5F2EA] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] whitespace-nowrap"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};
