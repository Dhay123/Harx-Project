import React, { useState } from 'react';
import { ArrowUpRight, Check, Plus } from 'lucide-react';
import { formatNaira, Product } from '../data/harxData';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  buyerType?: 'retail' | 'contractor';
  compact?: boolean;
  onAddToCart: (product: Product, qty?: number) => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  buyerType = 'retail',
  compact = false,
  onAddToCart,
  onSelectProduct,
}) => {
  const [justAdded, setJustAdded] = useState(false);

  const isContractor = buyerType === 'contractor';
  const displayPrice = isContractor ? product.bulkPriceNaira : product.priceNaira;
  const addQty = isContractor ? product.bulkMinQty : 1;

  const primarySpecs = product.specs.slice(0, 2);

  const handleAdd = () => {
    onAddToCart(product, addQty);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group bg-white dark:bg-[#1C1C1E] rounded-2xl border border-[#E7E1D8] dark:border-[#2E2E32] overflow-hidden flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:border-[#0F766E]/45 dark:hover:border-[#2DD4BF]/40 h-full">
      <div>
        {/* Image Frame */}
        <button
          type="button"
          onClick={() => onSelectProduct(product)}
          className="relative block w-full aspect-[4/3] overflow-hidden bg-[#E7E1D8] dark:bg-[#242427] border-b border-[#E7E1D8] dark:border-[#2E2E32] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0F766E]"
          aria-label={`Inspect ${product.name} specifications`}
        >
          <ResilientImage
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
          />
          <span
            className="
              absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-md
              bg-[#FAF8F5]/92 dark:bg-[#141416]/90 text-[#1C1C1E] dark:text-[#FAF8F5]
              text-[11px] font-semibold backdrop-blur-xs opacity-0 group-hover:opacity-100
              transition-opacity duration-150 border border-[#E7E1D8] dark:border-[#2E2E32]
            "
          >
            <span>Quick Specs</span>
            <ArrowUpRight className="w-3 h-3" />
          </span>
        </button>

        {/* Body */}
        <div className={`${compact ? 'p-4 space-y-2' : 'p-5 space-y-3'}`}>
          {/* Quiet Unboxed Category Metadata */}
          <p className="text-xs text-[#6B6760] dark:text-[#A8A29E] truncate">
            {product.category}
          </p>

          {/* Product Name */}
          <h3 className={`${compact ? 'text-[15px]' : 'text-base'} font-semibold text-[#1C1C1E] dark:text-[#FAF8F5] leading-snug line-clamp-2 min-h-[2.6em]`}>
            <button
              type="button"
              onClick={() => onSelectProduct(product)}
              className="text-left hover:text-[#0F766E] dark:hover:text-[#2DD4BF] transition-colors cursor-pointer"
            >
              {product.name}
            </button>
          </h3>

          {/* Engineering Key Specs Strip */}
          {!compact && primarySpecs.length > 0 && (
            <dl className="pt-2.5 border-t border-[#E7E1D8]/80 dark:border-[#2E2E32] grid grid-cols-2 gap-3 text-[11px]">
              {primarySpecs.map((spec) => (
                <div key={spec.label} className="min-w-0">
                  <dt className="text-[#6B6760] dark:text-[#A8A29E] truncate">{spec.label}</dt>
                  <dd className="font-semibold text-[#1C1C1E] dark:text-[#FAF8F5] truncate tabular-nums mt-0.5">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      {/* Pricing & Actions Footer */}
      <div
        className={`${
          compact ? 'px-4 pb-4 pt-3' : 'px-5 pb-5 pt-3.5'
        } border-t border-[#E7E1D8] dark:border-[#2E2E32] bg-[#FAF8F5]/65 dark:bg-[#171719] flex items-center justify-between gap-3`}
      >
        <div className="min-w-0">
          <div className="flex items-baseline gap-1.5">
            <span className={`${compact ? 'text-base' : 'text-lg'} font-bold text-[#1C1C1E] dark:text-[#FAF8F5] tabular-nums`}>
              {formatNaira(displayPrice)}
            </span>
            <span className="text-[11px] text-[#6B6760] dark:text-[#A8A29E] truncate">
              / {product.unitLabel}
            </span>
          </div>
          <p className="text-[11px] text-[#0F766E] dark:text-[#2DD4BF] font-medium tabular-nums truncate">
            {isContractor
              ? `Min ${product.bulkMinQty} · Retail ${formatNaira(product.priceNaira)}`
              : `${product.bulkMinQty}+ bulk: ${formatNaira(product.bulkPriceNaira)}`}
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {!compact && (
            <button
              type="button"
              onClick={() => onSelectProduct(product)}
              className="px-3 py-2 min-h-[40px] rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] bg-white dark:bg-[#1C1C1E] text-xs font-medium text-[#1C1C1E] dark:text-[#FAF8F5] hover:bg-[#E7E1D8]/45 dark:hover:bg-[#242427] transition-colors cursor-pointer whitespace-nowrap"
            >
              Specs
            </button>
          )}
          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              justAdded
                ? 'bg-[#115E59] text-[#FAF8F5]'
                : 'bg-[#0F766E] text-[#FAF8F5] hover:bg-[#115E59]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                <span>{isContractor ? `Add ${product.bulkMinQty}` : compact ? 'Add' : 'Add to Bag'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
