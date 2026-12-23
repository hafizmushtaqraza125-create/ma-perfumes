import React, { useEffect, useState } from 'react';
import { MessageCircle, Minus, Pencil, Plus, ShoppingBag, X } from 'lucide-react';
import { BRAND } from '../constants';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types';
import {
  buildProductWhatsAppMessage,
  buildWhatsAppUrl,
  formatPKR,
  getDiscountedPrice,
} from '../utils/format';
import { LabeledPerfumeBottle } from './LabeledPerfumeBottle';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onEditProduct: (productId: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onEditProduct,
}) => {
  const { addToCart } = useStore();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!product) return;
    const idx50 = product.sizes.findIndex((s) => s.label.toLowerCase().includes('50ml'));
    setSelectedIdx(idx50 >= 0 ? idx50 : 0);
    setQuantity(1);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const safeIdx = selectedIdx < product.sizes.length ? selectedIdx : 0;
  const selectedSize = product.sizes[safeIdx] ?? product.sizes[0];
  const price = getDiscountedPrice(selectedSize?.price ?? 0);

  const handleAdd = () => {
    if (!selectedSize || !product.inStock) return;
    addToCart(
      {
        key: `${product.id}::${selectedSize.label}`,
        productId: product.id,
        name: product.name,
        category: product.category,
        sizeLabel: selectedSize.label,
        unitPrice: selectedSize.price,
        salePrice: price,
        image: product.image,
      },
      quantity
    );
    onClose();
  };

  const whatsappHref = buildWhatsAppUrl(
    buildProductWhatsAppMessage(
      product.name,
      selectedSize?.label ?? '50ml',
      price,
      quantity
    )
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-4xl max-h-[92vh] overflow-y-auto grid-cols-1 md:grid-cols-12 bg-[#141414] border border-[#2c2924]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center bg-[#0a0a0a]/85 border border-[#2c2924] text-[#F5F2EA] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Realistic Labeled Bottle */}
        <div className="md:col-span-5 bg-[#0c0c0c] aspect-[3/4] md:aspect-auto md:min-h-[480px]">
          <LabeledPerfumeBottle
            name={product.name}
            sizeLabel={selectedSize?.label ?? '50ml'}
            image={product.image}
            category={product.category}
          />
        </div>

        {/* Right Details */}
        <div className="md:col-span-7 flex flex-col p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-[11px] tracking-[0.14em] text-[#D4AF37] uppercase">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span>{product.longevity}</span>
            {product.bestseller && (
              <>
                <span aria-hidden="true">·</span>
                <span>Signature</span>
              </>
            )}
          </div>

          <h2
            id="product-modal-title"
            className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#F5F2EA]"
          >
            {product.name}
          </h2>
          {product.inspiredBy && (
            <p className="mt-1 text-xs text-[#A39E93]">{product.inspiredBy}</p>
          )}

          <p className="mt-4 text-sm leading-relaxed text-[#C8C3B8]">{product.description}</p>

          {/* Fragrance Pyramid */}
          <div className="mt-6 grid grid-cols-1 gap-3 border-y border-[#262420] py-4 sm:grid-cols-3 text-xs">
            <div>
              <span className="block tracking-[0.1em] text-[#D4AF37] uppercase">Top Notes</span>
              <span className="mt-1 block text-[#C8C3B8]">{product.topNotes}</span>
            </div>
            <div>
              <span className="block tracking-[0.1em] text-[#D4AF37] uppercase">Heart Notes</span>
              <span className="mt-1 block text-[#C8C3B8]">{product.heartNotes}</span>
            </div>
            <div>
              <span className="block tracking-[0.1em] text-[#D4AF37] uppercase">Base Notes</span>
              <span className="mt-1 block text-[#C8C3B8]">{product.baseNotes}</span>
            </div>
          </div>

          {/* Size Selection */}
          <div className="mt-6">
            <span className="block text-xs tracking-[0.1em] text-[#A39E93] uppercase">
              Select Bottle Size
            </span>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {product.sizes.map((size, idx) => {
                const active = idx === safeIdx;
                return (
                  <button
                    key={size.label}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`border px-3.5 py-2 text-xs transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#E6C766]'
                        : 'border-[#262420] bg-[#0f0f0f] text-[#C8C3B8] hover:border-[#D4AF37]/50'
                    }`}
                  >
                    {size.label} — {formatPKR(getDiscountedPrice(size.price))}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Price */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="block text-2xl font-semibold text-[#F5F2EA] tabular-nums">
                {formatPKR(price * quantity)}
              </span>
              <span className="text-[11px] text-[#A39E93]">
                Dispatched from {BRAND.locationShort}
              </span>
            </div>

            <div className="inline-flex items-center border border-[#262420] bg-[#0f0f0f]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-10 w-10 items-center justify-center text-[#C8C3B8] hover:text-[#D4AF37] cursor-pointer"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-10 text-center text-sm font-medium text-[#F5F2EA] tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="flex h-10 w-10 items-center justify-center text-[#C8C3B8] hover:text-[#D4AF37] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleAdd}
              disabled={!product.inStock}
              className="inline-flex h-12 items-center justify-center gap-2 bg-[#D4AF37] px-5 text-xs font-semibold tracking-[0.06em] text-[#0a0a0a] transition-colors hover:bg-[#E6C766] disabled:opacity-40 cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>{product.inStock ? 'Add to Bag' : 'Out of Stock'}</span>
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 border border-[#D4AF37]/50 px-5 text-xs font-medium tracking-[0.06em] text-[#F5F2EA] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Order on WhatsApp</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => onEditProduct(product.id)}
            className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 border border-[#2f2c26] bg-[#0f0f0f] px-4 text-xs text-[#C8C3B8] hover:border-[#D4AF37] hover:text-[#E6C766] transition-colors cursor-pointer"
          >
            <Pencil className="h-3.5 w-3.5" />
            <span>Edit Product (Price, Description &amp; Picture)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
