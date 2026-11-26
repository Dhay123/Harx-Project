import React, { useState } from 'react';
import { Minus, Plus, ShieldCheck, X } from 'lucide-react';
import { formatNaira, Product } from '../data/harxData';
import { ResilientImage } from './ResilientImage';

interface ProductModalProps {
  product: Product | null;
  buyerType: 'retail' | 'contractor';
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onBookInstall: (productName: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  buyerType,
  onClose,
  onAddToCart,
  onBookInstall,
}) => {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const isBulk = buyerType === 'contractor' || quantity >= product.bulkMinQty;
  const activeUnitPrice = isBulk ? product.bulkPriceNaira : product.priceNaira;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1C1C1E]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-3xl bg-[#FAF8F5] dark:bg-[#1C1C1E] rounded-2xl border border-[#E7E1D8] dark:border-[#2E2E32] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E7E1D8] dark:border-[#2E2E32]">
          <div className="flex items-center gap-2 text-xs text-[#6B6760] dark:text-[#A8A29E]">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{product.sku}</span>
            <span aria-hidden="true">·</span>
            <span>{product.availability}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#6B6760] dark:text-[#A8A29E] hover:text-[#1C1C1E] dark:hover:text-[#FAF8F5] hover:bg-[#E7E1D8]/50 dark:hover:bg-[#242427] transition-colors cursor-pointer"
            aria-label="Close product details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Left Image */}
          <div className="md:col-span-5 space-y-3">
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#E7E1D8] dark:bg-[#242427] border border-[#E7E1D8] dark:border-[#2E2E32]">
              <ResilientImage
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-3.5 rounded-xl bg-[#E7E1D8]/45 dark:bg-[#242427] border border-[#E7E1D8] dark:border-[#2E2E32] text-xs text-[#6B6760] dark:text-[#A8A29E] space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-[#1C1C1E] dark:text-[#FAF8F5]">
                <ShieldCheck className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                <span>Harx Verified Hardware</span>
              </div>
              <p>
                Contractor tier ({formatNaira(product.bulkPriceNaira)} / {product.unitLabel}) unlocks automatically at {product.bulkMinQty}+ {product.unitLabel}s.
              </p>
            </div>
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="md:col-span-7 space-y-5">
            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-bold text-[#1C1C1E] dark:text-[#FAF8F5] leading-snug">
                {product.name}
              </h2>
              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-bold text-[#1C1C1E] dark:text-[#FAF8F5] tabular-nums">
                  {formatNaira(activeUnitPrice)}
                </span>
                <span className="text-xs text-[#6B6760] dark:text-[#A8A29E]">
                  per {product.unitLabel}
                </span>
                {isBulk && (
                  <span className="text-xs font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                    Contractor rate (Retail {formatNaira(product.priceNaira)})
                  </span>
                )}
              </div>
              <p className="text-sm text-[#6B6760] dark:text-[#A8A29E] leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Technical Specs */}
            <div className="border-t border-[#E7E1D8] dark:border-[#2E2E32] pt-4">
              <h3 className="text-xs font-semibold text-[#1C1C1E] dark:text-[#FAF8F5] mb-2.5">
                Technical Specifications
              </h3>
              <dl className="divide-y divide-[#E7E1D8] dark:divide-[#2E2E32] text-xs">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="py-2 flex items-center justify-between gap-4">
                    <dt className="text-[#6B6760] dark:text-[#A8A29E]">{spec.label}</dt>
                    <dd className="font-medium text-[#1C1C1E] dark:text-[#FAF8F5] text-right tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Quantity & Add */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center border border-[#E7E1D8] dark:border-[#2E2E32] rounded-lg bg-white dark:bg-[#141416]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-11 inline-flex items-center justify-center text-[#1C1C1E] dark:text-[#FAF8F5] hover:bg-[#E7E1D8]/40 dark:hover:bg-[#242427] cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-semibold tabular-nums text-[#1C1C1E] dark:text-[#FAF8F5]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-10 h-11 inline-flex items-center justify-center text-[#1C1C1E] dark:text-[#FAF8F5] hover:bg-[#E7E1D8]/40 dark:hover:bg-[#242427] cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, quantity);
                  onClose();
                }}
                className="flex-1 min-w-[180px] px-5 py-3 rounded-lg bg-[#0F766E] text-[#FAF8F5] text-sm font-semibold hover:bg-[#115E59] transition-colors whitespace-nowrap cursor-pointer"
              >
                Add to Bag · {formatNaira(activeUnitPrice * quantity)}
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookInstall(product.name);
                }}
                className="w-full sm:w-auto px-4 py-3 rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] bg-white dark:bg-[#141416] text-sm font-medium text-[#1C1C1E] dark:text-[#FAF8F5] hover:bg-[#E7E1D8]/40 dark:hover:bg-[#242427] transition-colors whitespace-nowrap cursor-pointer"
              >
                Book Installation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
