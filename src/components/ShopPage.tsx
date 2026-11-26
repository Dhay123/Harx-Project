import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { Product, ProductCategory, PRODUCTS } from '../data/harxData';
import { ProductCard } from './ProductCard';

interface ShopPageProps {
  activeCategory: ProductCategory | 'All';
  onCategoryChange: (cat: ProductCategory | 'All') => void;
  buyerType: 'retail' | 'contractor';
  onBuyerTypeChange: (type: 'retail' | 'contractor') => void;
  onAddToCart: (product: Product, qty?: number) => void;
  onSelectProduct: (product: Product) => void;
  onBookSurvey: () => void;
}

const CATEGORIES: (ProductCategory | 'All')[] = [
  'All',
  'Smart Accessories',
  'Control Panels',
  'Electrical Supplies',
];

export const ShopPage: React.FC<ShopPageProps> = ({
  activeCategory,
  onCategoryChange,
  buyerType,
  onBuyerTypeChange,
  onAddToCart,
  onSelectProduct,
  onBookSurvey,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      {/* Storefront Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E7E1D8] dark:border-[#2E2E32]">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
            Harx Hardware Store
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#1C1C1E] dark:text-[#FAF8F5] tracking-tight">
            Smart accessories, control panels &amp; supplies
          </h1>
          <p className="text-sm sm:text-base text-[#6B6760] dark:text-[#A8A29E] leading-relaxed">
            Shop verified hardware in Nigerian Naira with instant WhatsApp order dispatch. Switch to Contractor Bulk to preview volume trade pricing.
          </p>
        </div>

        {/* Buyer Mode Toggle inside Store Toolbar */}
        <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
          <span className="text-xs font-medium text-[#6B6760] dark:text-[#A8A29E]">
            Display Pricing
          </span>
          <div className="inline-flex p-1 rounded-lg bg-[#E7E1D8] dark:bg-[#242427]">
            <button
              type="button"
              onClick={() => onBuyerTypeChange('retail')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                buyerType === 'retail'
                  ? 'bg-[#FAF8F5] dark:bg-[#141416] text-[#1C1C1E] dark:text-[#FAF8F5] shadow-xs'
                  : 'text-[#6B6760] dark:text-[#A8A29E] hover:text-[#1C1C1E] dark:hover:text-[#FAF8F5]'
              }`}
            >
              Homeowner Retail
            </button>
            <button
              type="button"
              onClick={() => onBuyerTypeChange('contractor')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                buyerType === 'contractor'
                  ? 'bg-[#FAF8F5] dark:bg-[#141416] text-[#0F766E] dark:text-[#2DD4BF] shadow-xs'
                  : 'text-[#6B6760] dark:text-[#A8A29E] hover:text-[#1C1C1E] dark:hover:text-[#FAF8F5]'
              }`}
            >
              Contractor Bulk
            </button>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs & Dedicated Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#E7E1D8]/70 dark:bg-[#242427] w-fit">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onCategoryChange(category)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#FAF8F5] dark:bg-[#141416] text-[#1C1C1E] dark:text-[#FAF8F5] shadow-xs'
                    : 'text-[#6B6760] dark:text-[#A8A29E] hover:text-[#1C1C1E] dark:hover:text-[#FAF8F5]'
                }`}
              >
                {category === 'All' ? 'All Hardware' : category}
              </button>
            );
          })}
        </div>

        {/* Search Input with Instant Clear Button */}
        <div className="relative w-full lg:w-96">
          <Search className="w-4 h-4 text-[#6B6760] dark:text-[#A8A29E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by product name or description..."
            aria-label="Search products by name or description"
            className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-[#E7E1D8] dark:border-[#2E2E32] bg-white dark:bg-[#1C1C1E] text-sm text-[#1C1C1E] dark:text-[#FAF8F5] placeholder:text-[#6B6760]/70 dark:placeholder:text-[#A8A29E]/70 focus:outline-none focus:border-[#0F766E] dark:focus:border-[#2DD4BF]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 inline-flex items-center justify-center rounded-md text-[#6B6760] dark:text-[#A8A29E] hover:text-[#1C1C1E] dark:hover:text-[#FAF8F5] hover:bg-[#E7E1D8]/50 dark:hover:bg-[#242427] cursor-pointer"
              aria-label="Clear search query"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B6760] dark:text-[#A8A29E]">
        <p className="tabular-nums">
          Showing {filteredProducts.length} of {PRODUCTS.length} products
          {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
          {searchQuery.trim() ? ` matching "${searchQuery.trim()}"` : ''}
        </p>
        <button
          type="button"
          onClick={onBookSurvey}
          className="text-[#0F766E] dark:text-[#2DD4BF] font-semibold hover:underline cursor-pointer"
        >
          Need a custom panel or site quote? Book survey
        </button>
      </div>

      {/* Redesigned 3-Column Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-16 text-center bg-white dark:bg-[#1C1C1E] rounded-2xl border border-[#E7E1D8] dark:border-[#2E2E32] space-y-3">
          <SlidersHorizontal className="w-7 h-7 text-[#6B6760] dark:text-[#A8A29E] mx-auto" />
          <p className="text-base font-semibold text-[#1C1C1E] dark:text-[#FAF8F5]">
            No matching hardware found
          </p>
          <p className="text-sm text-[#6B6760] dark:text-[#A8A29E] max-w-md mx-auto">
            No products matched &ldquo;{searchQuery.trim()}&rdquo;. Try searching for switch, panel, cable, surge, or reset your filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              onCategoryChange('All');
            }}
            className="px-4 py-2 rounded-lg bg-[#1C1C1E] dark:bg-[#0F766E] text-[#FAF8F5] text-xs font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              buyerType={buyerType}
              onAddToCart={onAddToCart}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      )}
    </div>
  );
};
