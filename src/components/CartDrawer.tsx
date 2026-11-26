import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  buildWhatsAppCartUrl,
  formatNaira,
  NIGERIAN_STATES,
  Product,
} from '../data/harxData';
import { ResilientImage } from './ResilientImage';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  buyerType: 'retail' | 'contractor';
  onBuyerTypeChange: (type: 'retail' | 'contractor') => void;
  onUpdateQty: (productId: string, qty: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onGoToShop: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  buyerType,
  onBuyerTypeChange,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onGoToShop,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [selectedState, setSelectedState] = useState(NIGERIAN_STATES[0].name);
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);
  const [orderRef, setOrderRef] = useState<string | null>(null);
  const [formError, setFormError] = useState('');

  if (!isOpen) return null;

  const getUnitPrice = (item: CartItem) => {
    const qualifiesBulk = buyerType === 'contractor' || item.quantity >= item.product.bulkMinQty;
    return qualifiesBulk ? item.product.bulkPriceNaira : item.product.priceNaira;
  };

  const subtotal = items.reduce((sum, item) => sum + getUnitPrice(item) * item.quantity, 0);
  const retailSubtotal = items.reduce((sum, item) => sum + item.product.priceNaira * item.quantity, 0);
  const savings = Math.max(0, retailSubtotal - subtotal);
  const stateConfig = NIGERIAN_STATES.find((s) => s.name === selectedState) || NIGERIAN_STATES[0];
  const deliveryFee = items.length > 0 ? stateConfig.deliveryFee : 0;
  const total = subtotal + deliveryFee;

  const lineItemsForUrl = items.map((item) => ({
    product: item.product,
    quantity: item.quantity,
    unitPrice: getUnitPrice(item),
  }));

  const whatsappUrl = buildWhatsAppCartUrl({
    items: lineItemsForUrl,
    subtotal,
    deliveryState: selectedState,
    deliveryFee,
    customerName: customerName.trim(),
    customerPhone: customerPhone.trim(),
    buyerType,
    notes,
  });

  const validateBeforeCheckout = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!customerName.trim() || customerPhone.trim().length < 7) {
      e.preventDefault();
      setFormError('Please enter your name and a valid Nigerian phone or WhatsApp number.');
      return;
    }
    setFormError('');
    setOrderRef(`HX-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  const handleCopySummary = async () => {
    if (!customerName.trim() || customerPhone.trim().length < 7) {
      setFormError('Enter your name and phone number first to generate your itemized order.');
      return;
    }
    setFormError('');
    const summaryText = decodeURIComponent(whatsappUrl.split('text=')[1] || '');
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setOrderRef(`HX-${Math.floor(100000 + Math.random() * 900000)}`);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setOrderRef(`HX-${Math.floor(100000 + Math.random() * 900000)}`);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1C1C1E]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag and WhatsApp Checkout"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 w-full max-w-md bg-[#FAF8F5] dark:bg-[#141416] h-full flex flex-col border-l border-[#E7E1D8] dark:border-[#2E2E32] shadow-2xl">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E7E1D8] dark:border-[#2E2E32] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#0F766E] dark:text-[#2DD4BF]" strokeWidth={1.75} />
            <h2 className="text-lg font-semibold text-[#1C1C1E] dark:text-[#FAF8F5]">
              Hardware Bag{' '}
              <span className="tabular-nums text-[#6B6760] dark:text-[#A8A29E] font-normal">
                ({items.reduce((a, b) => a + b.quantity, 0)})
              </span>
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#6B6760] dark:text-[#A8A29E] hover:text-[#1C1C1E] dark:hover:text-[#FAF8F5] hover:bg-[#E7E1D8]/50 dark:hover:bg-[#242427] transition-colors cursor-pointer"
            aria-label="Close bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Pricing tier selector */}
        <div className="px-6 py-3 bg-[#E7E1D8]/40 dark:bg-[#1C1C1E] border-b border-[#E7E1D8] dark:border-[#2E2E32] flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-[#6B6760] dark:text-[#A8A29E]">Pricing Mode</span>
          <div className="inline-flex p-0.5 rounded-lg bg-[#E7E1D8] dark:bg-[#242427]">
            <button
              type="button"
              onClick={() => onBuyerTypeChange('retail')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                buyerType === 'retail'
                  ? 'bg-[#FAF8F5] dark:bg-[#141416] text-[#1C1C1E] dark:text-[#FAF8F5] shadow-xs'
                  : 'text-[#6B6760] dark:text-[#A8A29E] hover:text-[#1C1C1E] dark:hover:text-[#FAF8F5]'
              }`}
            >
              Homeowner
            </button>
            <button
              type="button"
              onClick={() => onBuyerTypeChange('contractor')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                buyerType === 'contractor'
                  ? 'bg-[#FAF8F5] dark:bg-[#141416] text-[#0F766E] dark:text-[#2DD4BF] shadow-xs'
                  : 'text-[#6B6760] dark:text-[#A8A29E] hover:text-[#1C1C1E] dark:hover:text-[#FAF8F5]'
              }`}
            >
              Contractor Bulk
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {items.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#E7E1D8] dark:bg-[#242427] mx-auto flex items-center justify-center text-[#6B6760] dark:text-[#A8A29E]">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <p className="text-base font-semibold text-[#1C1C1E] dark:text-[#FAF8F5]">
                  Your hardware bag is empty
                </p>
                <p className="text-sm text-[#6B6760] dark:text-[#A8A29E] max-w-xs mx-auto">
                  Add smart switches, changeover panels, or copper cables to prepare an instant WhatsApp order.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToShop();
                }}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#0F766E] text-[#FAF8F5] text-sm font-semibold hover:bg-[#115E59] transition-colors cursor-pointer"
              >
                Browse Hardware Store
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {items.map((item) => {
                  const unitPrice = getUnitPrice(item);
                  const isBulkApplied = unitPrice < item.product.priceNaira;
                  return (
                    <div
                      key={item.product.id}
                      className="flex gap-3.5 pb-4 border-b border-[#E7E1D8] dark:border-[#2E2E32]"
                    >
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#E7E1D8] dark:bg-[#242427] shrink-0">
                        <ResilientImage
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-xs text-[#6B6760] dark:text-[#A8A29E]">{item.product.sku}</p>
                            <h3 className="text-sm font-semibold text-[#1C1C1E] dark:text-[#FAF8F5] leading-snug">
                              {item.product.name}
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.product.id)}
                            className="p-1.5 text-[#6B6760] dark:text-[#A8A29E] hover:text-[#1C1C1E] dark:hover:text-[#FAF8F5] cursor-pointer"
                            aria-label={`Remove ${item.product.name}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2 mt-2">
                          <div className="inline-flex items-center border border-[#E7E1D8] dark:border-[#2E2E32] rounded-lg bg-white dark:bg-[#1C1C1E]">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.product.id, item.quantity - 1)}
                              className="w-8 h-8 inline-flex items-center justify-center text-[#1C1C1E] dark:text-[#FAF8F5] hover:bg-[#E7E1D8]/40 dark:hover:bg-[#242427] cursor-pointer"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-8 text-center text-xs font-semibold tabular-nums text-[#1C1C1E] dark:text-[#FAF8F5]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.product.id, item.quantity + 1)}
                              className="w-8 h-8 inline-flex items-center justify-center text-[#1C1C1E] dark:text-[#FAF8F5] hover:bg-[#E7E1D8]/40 dark:hover:bg-[#242427] cursor-pointer"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="text-right">
                            <p className="text-sm font-semibold text-[#1C1C1E] dark:text-[#FAF8F5] tabular-nums">
                              {formatNaira(unitPrice * item.quantity)}
                            </p>
                            {isBulkApplied && (
                              <p className="text-[11px] text-[#0F766E] dark:text-[#2DD4BF] font-medium">
                                Contractor tier applied
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Delivery & Customer Info for WhatsApp Dispatch */}
              <div className="space-y-3.5 pt-1">
                <h3 className="text-sm font-semibold text-[#1C1C1E] dark:text-[#FAF8F5]">
                  Delivery &amp; WhatsApp Dispatch Details
                </h3>

                <div className="grid grid-cols-1 gap-3">
                  <div>
                    <label htmlFor="cart-name" className="block text-xs font-medium text-[#6B6760] dark:text-[#A8A29E] mb-1">
                      Full Name or Company
                    </label>
                    <input
                      id="cart-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Chinedu Okafor / BuildCore Ltd"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] bg-white dark:bg-[#1C1C1E] text-sm text-[#1C1C1E] dark:text-[#FAF8F5] placeholder:text-[#6B6760]/60 dark:placeholder:text-[#A8A29E]/60 focus:outline-none focus:border-[#0F766E] dark:focus:border-[#2DD4BF]"
                    />
                  </div>

                  <div>
                    <label htmlFor="cart-phone" className="block text-xs font-medium text-[#6B6760] dark:text-[#A8A29E] mb-1">
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="cart-phone"
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="e.g. 0803 123 4567"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] bg-white dark:bg-[#1C1C1E] text-sm text-[#1C1C1E] dark:text-[#FAF8F5] placeholder:text-[#6B6760]/60 dark:placeholder:text-[#A8A29E]/60 focus:outline-none focus:border-[#0F766E] dark:focus:border-[#2DD4BF]"
                    />
                  </div>

                  <div>
                    <label htmlFor="cart-state" className="block text-xs font-medium text-[#6B6760] dark:text-[#A8A29E] mb-1">
                      Delivery Zone (Nigeria)
                    </label>
                    <select
                      id="cart-state"
                      value={selectedState}
                      onChange={(e) => setSelectedState(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] bg-white dark:bg-[#1C1C1E] text-sm text-[#1C1C1E] dark:text-[#FAF8F5] focus:outline-none focus:border-[#0F766E] dark:focus:border-[#2DD4BF]"
                    >
                      {NIGERIAN_STATES.map((st) => (
                        <option key={st.name} value={st.name}>
                          {st.name} — {formatNaira(st.deliveryFee)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="cart-notes" className="block text-xs font-medium text-[#6B6760] dark:text-[#A8A29E] mb-1">
                      Installation or Site Note (Optional)
                    </label>
                    <input
                      id="cart-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Request installation quote for Lekki site"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] bg-white dark:bg-[#1C1C1E] text-sm text-[#1C1C1E] dark:text-[#FAF8F5] placeholder:text-[#6B6760]/60 dark:placeholder:text-[#A8A29E]/60 focus:outline-none focus:border-[#0F766E] dark:focus:border-[#2DD4BF]"
                    />
                  </div>
                </div>

                {formError && (
                  <p className="text-xs font-medium text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 rounded-lg px-3 py-2">
                    {formError}
                  </p>
                )}

                {orderRef && (
                  <div className="p-3.5 rounded-lg bg-[#0F766E]/10 dark:bg-[#0F766E]/20 border border-[#0F766E]/25 text-xs text-[#1C1C1E] dark:text-[#FAF8F5] space-y-1">
                    <p className="font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                      Order Draft Prepared · Ref {orderRef}
                    </p>
                    <p className="text-[#6B6760] dark:text-[#A8A29E]">
                      Your itemized invoice has been formatted for WhatsApp. Our Lagos/Abuja sales engineer will confirm stock and transfer/POD details.
                    </p>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Footer Totals & WhatsApp Checkout */}
        {items.length > 0 && (
          <div className="px-6 py-4 border-t border-[#E7E1D8] dark:border-[#2E2E32] bg-white dark:bg-[#1C1C1E] space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#6B6760] dark:text-[#A8A29E]">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium text-[#1C1C1E] dark:text-[#FAF8F5]">
                  {formatNaira(subtotal)}
                </span>
              </div>
              {savings > 0 && (
                <div className="flex justify-between text-[#0F766E] dark:text-[#2DD4BF] text-xs font-medium">
                  <span>Contractor Volume Savings</span>
                  <span className="tabular-nums">−{formatNaira(savings)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#6B6760] dark:text-[#A8A29E]">
                <span>Estimated Delivery ({selectedState.split(' ')[0]})</span>
                <span className="tabular-nums font-medium text-[#1C1C1E] dark:text-[#FAF8F5]">
                  {formatNaira(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#E7E1D8] dark:border-[#2E2E32] text-base font-bold text-[#1C1C1E] dark:text-[#FAF8F5]">
                <span>Total Estimate</span>
                <span className="tabular-nums">{formatNaira(total)}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={validateBeforeCheckout}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0F766E] text-[#FAF8F5] text-sm font-semibold hover:bg-[#115E59] transition-colors whitespace-nowrap"
              >
                <span>Complete Order via WhatsApp</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] text-xs font-medium text-[#1C1C1E] dark:text-[#FAF8F5] hover:bg-[#FAF8F5] dark:hover:bg-[#242427] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copied ? 'Order Copied' : 'Copy Order Summary'}</span>
                </button>
                <button
                  type="button"
                  onClick={onClearCart}
                  className="px-3 py-2 rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] text-xs font-medium text-[#6B6760] dark:text-[#A8A29E] hover:text-[#1C1C1E] dark:hover:text-[#FAF8F5] transition-colors cursor-pointer"
                >
                  Clear Bag
                </button>
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
