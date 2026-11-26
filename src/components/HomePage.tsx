import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Wrench,
} from 'lucide-react';
import {
  buildWhatsAppBookingUrl,
  IMAGES,
  PageRoute,
  Product,
  ProductCategory,
  PRODUCTS,
} from '../data/harxData';
import { ProductCard } from './ProductCard';
import { ResilientImage } from './ResilientImage';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onNavigateShopCategory: (category: ProductCategory | 'All') => void;
  onAddToCart: (product: Product, qty?: number) => void;
  onSelectProduct: (product: Product) => void;
  prefilledBookingNote: string;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onNavigateShopCategory,
  onAddToCart,
  onSelectProduct,
  prefilledBookingNote,
}) => {
  const smartSliderRef = useRef<HTMLDivElement | null>(null);
  const smartPreviews = PRODUCTS.filter((p) => p.category === 'Smart Accessories');
  const panelPreviews = PRODUCTS.filter((p) => p.featuredSection === 'panel').slice(0, 4);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateSliderButtons = () => {
    const el = smartSliderRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  const slideSmartProducts = (direction: 'prev' | 'next') => {
    const el = smartSliderRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.72));
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  const [serviceType, setServiceType] = useState('Smart Home Installation');
  const [propertyType, setPropertyType] = useState('Residential Home / Duplex');
  const [location, setLocation] = useState('Lagos (Island / Lekki / Ikoyi)');
  const [preferredDate, setPreferredDate] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [details, setDetails] = useState(prefilledBookingNote);
  const [bookingError, setBookingError] = useState('');
  const [bookingConfirmed, setBookingConfirmed] = useState<{
    ref: string;
    whatsappUrl: string;
  } | null>(null);

  React.useEffect(() => {
    if (prefilledBookingNote) {
      setDetails(prefilledBookingNote);
    }
  }, [prefilledBookingNote]);

  React.useEffect(() => {
    updateSliderButtons();
    window.addEventListener('resize', updateSliderButtons);
    return () => window.removeEventListener('resize', updateSliderButtons);
  }, []);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || phone.trim().length < 7) {
      setBookingError('Please provide your full name and a valid Nigerian phone number.');
      return;
    }
    setBookingError('');
    const ref = `HX-ENG-${Math.floor(1000 + Math.random() * 9000)}`;
    const whatsappUrl = buildWhatsAppBookingUrl({
      serviceType,
      propertyType,
      location,
      preferredDate,
      fullName: fullName.trim(),
      phone: phone.trim(),
      details: details.trim(),
    });
    setBookingConfirmed({ ref, whatsappUrl });
  };

  return (
    <div>
      {/* SECTION 1: Hero & Core Value Proposition */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8 py-2">
            <div className="space-y-5">
              <p className="text-xs font-semibold tracking-wide text-[#0F766E] dark:text-[#2DD4BF]">
                Harx Engineering · Smart Home &amp; Electrical Control
              </p>
              <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-bold text-[#1C1C1E] dark:text-[#FAF8F5] leading-[1.1] tracking-tight">
                Smart home systems and electrical control built to last.
              </h1>
              <p className="text-base sm:text-[17px] text-[#6B6760] dark:text-[#A8A29E] leading-relaxed max-w-xl">
                Harx is an engineering company supplying certified smart home accessories, custom changeover panels, and pure copper electrical supplies—paired with full design, installation, and lifecycle maintenance across Nigeria.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigateShopCategory('All')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] rounded-lg bg-[#0F766E] text-[#FAF8F5] text-sm font-semibold hover:bg-[#115E59] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Explore Hardware Store</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#booking-section"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] bg-white dark:bg-[#1C1C1E] text-[#1C1C1E] dark:text-[#FAF8F5] text-sm font-semibold hover:bg-[#E7E1D8]/45 dark:hover:bg-[#242427] transition-colors whitespace-nowrap"
              >
                <span>Book Engineering Survey</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden bg-[#E7E1D8] dark:bg-[#242427] border border-[#E7E1D8] dark:border-[#2E2E32] aspect-[16/10] lg:aspect-auto lg:h-full min-h-[300px]">
              <ResilientImage
                src={IMAGES.hero}
                alt="Modern residence equipped with a Harx matte charcoal smart home control panel"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-[#FAF8F5]">
                <p className="text-xs text-[#FAF8F5]/80">
                  Old Ikoyi Residential Commission · Smart Lighting &amp; Split-Bus Power
                </p>
                <p className="text-sm sm:text-base font-semibold mt-0.5">
                  Engineered for homeowners and MEP contractors nationwide
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Engineering Strip below Hero Split */}
        <div className="mt-10 pt-8 border-t border-[#E7E1D8] dark:border-[#2E2E32] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
              01. Hardware &amp; Execution
            </p>
            <p className="text-sm font-semibold text-[#1C1C1E] dark:text-[#FAF8F5]">
              Two-Service Engineering Model
            </p>
            <p className="text-xs text-[#6B6760] dark:text-[#A8A29E] leading-relaxed">
              Buy verified components directly or engage our engineers for complete installation.
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
              02. Homeowner &amp; Trade
            </p>
            <p className="text-sm font-semibold text-[#1C1C1E] dark:text-[#FAF8F5]">
              Single Units &amp; Contractor Bulk
            </p>
            <p className="text-xs text-[#6B6760] dark:text-[#A8A29E] leading-relaxed">
              Curated smart packages for homes, pallet-ready copper cable &amp; breakers for contractors.
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
              03. Nigerian Grid Ready
            </p>
            <p className="text-sm font-semibold text-[#1C1C1E] dark:text-[#FAF8F5]">
              Grid · Generator · Inverter Sync
            </p>
            <p className="text-xs text-[#6B6760] dark:text-[#A8A29E] leading-relaxed">
              230V/415V 50Hz boards with surge protection and split critical-load busbars.
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
              04. Direct Dispatch
            </p>
            <p className="text-sm font-semibold text-[#1C1C1E] dark:text-[#FAF8F5]">
              Lagos, Abuja &amp; Nationwide
            </p>
            <p className="text-xs text-[#6B6760] dark:text-[#A8A29E] leading-relaxed">
              Same-day warehouse pickup in Lagos and verified waybill delivery across Nigeria.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2A: Smart Home Accessories Horizontal Slider */}
      <section className="border-t border-[#E7E1D8] dark:border-[#2E2E32] bg-[#E7E1D8]/30 dark:bg-[#19191B] py-14 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                Smart Home Accessories
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1C1C1E] dark:text-[#FAF8F5] tracking-tight">
                Responsive switches, hubs, and access control
              </h2>
              <p className="text-sm sm:text-base text-[#6B6760] dark:text-[#A8A29E]">
                Architectural finishes engineered to fit standard Nigerian 86mm wall boxes and run reliably offline.
              </p>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => slideSmartProducts('prev')}
                  disabled={!canScrollLeft}
                  aria-label="Previous smart products"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] bg-white dark:bg-[#1C1C1E] text-[#1C1C1E] dark:text-[#FAF8F5] hover:bg-[#E7E1D8]/45 dark:hover:bg-[#242427] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => slideSmartProducts('next')}
                  disabled={!canScrollRight}
                  aria-label="Next smart products"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] bg-white dark:bg-[#1C1C1E] text-[#1C1C1E] dark:text-[#FAF8F5] hover:bg-[#E7E1D8]/45 dark:hover:bg-[#242427] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onNavigateShopCategory('Smart Accessories')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:text-[#115E59] dark:hover:text-[#5EEAD4] whitespace-nowrap cursor-pointer"
              >
                <span>Shop Smart Accessories</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Horizontal Scroll Slider */}
          <div
            ref={smartSliderRef}
            onScroll={updateSliderButtons}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {smartPreviews.map((product) => (
              <div
                key={product.id}
                className="w-[272px] sm:w-[292px] lg:w-[300px] shrink-0 snap-start"
              >
                <ProductCard
                  product={product}
                  compact
                  onAddToCart={onAddToCart}
                  onSelectProduct={onSelectProduct}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2B: Electrical Control Panel Components & Supplies Preview */}
      <section className="border-t border-[#E7E1D8] dark:border-[#2E2E32] py-14 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                Control Panels &amp; Power Supplies
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1C1C1E] dark:text-[#FAF8F5] tracking-tight">
                Pre-wired changeover boards, protection &amp; cabling
              </h2>
              <p className="text-sm sm:text-base text-[#6B6760] dark:text-[#A8A29E]">
                Bench-tested distribution panels, DIN-rail surge protection, and pure-copper armoured supplies for dependable power distribution.
              </p>
            </div>
            <div className="flex items-center gap-5 shrink-0">
              <button
                type="button"
                onClick={() => onNavigateShopCategory('Control Panels')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:text-[#115E59] dark:hover:text-[#5EEAD4] whitespace-nowrap cursor-pointer"
              >
                <span>Shop Control Panels</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateShopCategory('Electrical Supplies')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6B6760] dark:text-[#A8A29E] hover:text-[#1C1C1E] dark:hover:text-[#FAF8F5] whitespace-nowrap cursor-pointer"
              >
                <span>Cables &amp; Breakers</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {panelPreviews.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                compact
                onAddToCart={onAddToCart}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Engineering Services, Proof & Inline Booking */}
      <section
        id="booking-section"
        className="border-t border-[#E7E1D8] dark:border-[#2E2E32] bg-[#E7E1D8]/35 dark:bg-[#19191B] py-14 sm:py-20"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Services Overview & Proof */}
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                  Engineering &amp; Field Services
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#1C1C1E] dark:text-[#FAF8F5] tracking-tight">
                  Installation, preventative maintenance, and technical support
                </h2>
                <p className="text-sm sm:text-base text-[#6B6760] dark:text-[#A8A29E] leading-relaxed">
                  Every panel and smart accessory we supply can be designed, installed, and maintained by Harx field engineers—giving homeowners and facility managers a single accountable partner.
                </p>
              </div>

              <div className="rounded-xl overflow-hidden border border-[#E7E1D8] dark:border-[#2E2E32] bg-[#E7E1D8] dark:bg-[#242427] aspect-[16/9]">
                <ResilientImage
                  src={IMAGES.service}
                  alt="Harx electrical engineer calibrating a wall-mounted smart distribution panel"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Numbered Editorial Services List */}
              <div className="divide-y divide-[#E7E1D8] dark:divide-[#2E2E32] border-y border-[#E7E1D8] dark:border-[#2E2E32]">
                <div className="py-4 space-y-1">
                  <h3 className="text-base font-semibold text-[#1C1C1E] dark:text-[#FAF8F5]">
                    01. Design &amp; Certified Installation
                  </h3>
                  <p className="text-sm text-[#6B6760] dark:text-[#A8A29E] leading-relaxed">
                    Load scheduling, panel fabrication, smart switch mapping, and full commissioning for new builds and lived-in retrofits.
                  </p>
                </div>
                <div className="py-4 space-y-1">
                  <h3 className="text-base font-semibold text-[#1C1C1E] dark:text-[#FAF8F5]">
                    02. Preventative Maintenance Plans
                  </h3>
                  <p className="text-sm text-[#6B6760] dark:text-[#A8A29E] leading-relaxed">
                    Scheduled thermal inspections, terminal torque verification, surge arrester checks, and ATS transfer testing for estates and clinics.
                  </p>
                </div>
                <div className="py-4 space-y-1">
                  <h3 className="text-base font-semibold text-[#1C1C1E] dark:text-[#FAF8F5]">
                    03. Technical Support &amp; Diagnostics
                  </h3>
                  <p className="text-sm text-[#6B6760] dark:text-[#A8A29E] leading-relaxed">
                    Rapid remote firmware diagnostics and on-site electrical troubleshooting with under-4-hour dispatch in Lagos and Abuja.
                  </p>
                </div>
              </div>

              {/* Adjacent Quantified Proof */}
              <div className="grid grid-cols-3 gap-4 pt-1">
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-[#1C1C1E] dark:text-[#FAF8F5] tabular-nums">
                    140+
                  </p>
                  <p className="text-xs text-[#6B6760] dark:text-[#A8A29E] mt-0.5">
                    Systems commissioned across Nigeria
                  </p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-[#1C1C1E] dark:text-[#FAF8F5] tabular-nums">
                    99.4%
                  </p>
                  <p className="text-xs text-[#6B6760] dark:text-[#A8A29E] mt-0.5">
                    Measured ATS uptime in 2025–2026
                  </p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-[#1C1C1E] dark:text-[#FAF8F5] tabular-nums">
                    &lt; 4 hrs
                  </p>
                  <p className="text-xs text-[#6B6760] dark:text-[#A8A29E] mt-0.5">
                    Lagos &amp; Abuja fault response SLA
                  </p>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:text-[#115E59] dark:hover:text-[#5EEAD4] cursor-pointer"
                >
                  <span>Inspect Completed Nigerian Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right: Service Booking Module */}
            <div className="lg:col-span-6 bg-[#FAF8F5] dark:bg-[#1C1C1E] rounded-2xl border border-[#E7E1D8] dark:border-[#2E2E32] p-6 sm:p-8 shadow-xs">
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E7E1D8] dark:border-[#2E2E32]">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                    <Wrench className="w-3.5 h-3.5" />
                    <span>Booking Desk</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#1C1C1E] dark:text-[#FAF8F5]">
                    Book Installation, Maintenance or Site Survey
                  </h3>
                  <p className="text-xs text-[#6B6760] dark:text-[#A8A29E]">
                    Schedule a certified Harx engineer to inspect your site or scope a control panel build.
                  </p>
                </div>
              </div>

              {bookingConfirmed ? (
                <div className="py-8 space-y-5">
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-[#0F766E]/10 dark:bg-[#0F766E]/20 border border-[#0F766E]/25">
                    <CheckCircle2 className="w-5 h-5 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-[#1C1C1E] dark:text-[#FAF8F5]">
                        Engineering Visit Logged · {bookingConfirmed.ref}
                      </p>
                      <p className="text-xs text-[#6B6760] dark:text-[#A8A29E] leading-relaxed">
                        Thank you, {fullName}. Our engineering desk has your request for{' '}
                        <strong>{serviceType}</strong> in <strong>{location}</strong>. Send the pre-filled brief directly on WhatsApp for immediate dispatch confirmation.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={bookingConfirmed.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0F766E] text-[#FAF8F5] text-sm font-semibold hover:bg-[#115E59] transition-colors"
                    >
                      <span>Confirm Slot via WhatsApp</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setBookingConfirmed(null)}
                      className="px-4 py-3 rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] bg-white dark:bg-[#141416] text-sm font-medium text-[#1C1C1E] dark:text-[#FAF8F5] hover:bg-[#E7E1D8]/40 dark:hover:bg-[#242427] transition-colors cursor-pointer"
                    >
                      Book Another Visit
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="pt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="bk-service" className="block text-xs font-medium text-[#6B6760] dark:text-[#A8A29E] mb-1.5">
                        Service Required
                      </label>
                      <select
                        id="bk-service"
                        value={serviceType}
                        onChange={(e) => setServiceType(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] bg-white dark:bg-[#141416] text-sm text-[#1C1C1E] dark:text-[#FAF8F5] focus:outline-none focus:border-[#0F766E] dark:focus:border-[#2DD4BF]"
                      >
                        <option>Smart Home Installation</option>
                        <option>Control Panel &amp; ATS Fabrication</option>
                        <option>Preventative Maintenance Audit</option>
                        <option>Technical Support &amp; Diagnostics</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="bk-property" className="block text-xs font-medium text-[#6B6760] dark:text-[#A8A29E] mb-1.5">
                        Project / Client Type
                      </label>
                      <select
                        id="bk-property"
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] bg-white dark:bg-[#141416] text-sm text-[#1C1C1E] dark:text-[#FAF8F5] focus:outline-none focus:border-[#0F766E] dark:focus:border-[#2DD4BF]"
                      >
                        <option>Residential Home / Duplex</option>
                        <option>Multi-Unit Estate / Terrace</option>
                        <option>Commercial / Clinic / Office</option>
                        <option>Contractor Partnership</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="bk-location" className="block text-xs font-medium text-[#6B6760] dark:text-[#A8A29E] mb-1.5">
                        Location / State
                      </label>
                      <select
                        id="bk-location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] bg-white dark:bg-[#141416] text-sm text-[#1C1C1E] dark:text-[#FAF8F5] focus:outline-none focus:border-[#0F766E] dark:focus:border-[#2DD4BF]"
                      >
                        <option>Lagos (Island / Lekki / Ikoyi)</option>
                        <option>Lagos Mainland</option>
                        <option>Abuja FCT</option>
                        <option>Rivers (Port Harcourt)</option>
                        <option>Other Nigerian State</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="bk-date" className="block text-xs font-medium text-[#6B6760] dark:text-[#A8A29E] mb-1.5">
                        Preferred Survey Date
                      </label>
                      <input
                        id="bk-date"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] bg-white dark:bg-[#141416] text-sm text-[#1C1C1E] dark:text-[#FAF8F5] focus:outline-none focus:border-[#0F766E] dark:focus:border-[#2DD4BF]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="bk-name" className="block text-xs font-medium text-[#6B6760] dark:text-[#A8A29E] mb-1.5">
                        Full Name
                      </label>
                      <input
                        id="bk-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Adebayo Ogunleye"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] bg-white dark:bg-[#141416] text-sm text-[#1C1C1E] dark:text-[#FAF8F5] placeholder:text-[#6B6760]/60 dark:placeholder:text-[#A8A29E]/60 focus:outline-none focus:border-[#0F766E] dark:focus:border-[#2DD4BF]"
                      />
                    </div>

                    <div>
                      <label htmlFor="bk-phone" className="block text-xs font-medium text-[#6B6760] dark:text-[#A8A29E] mb-1.5">
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="bk-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 0809 000 4279"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] bg-white dark:bg-[#141416] text-sm text-[#1C1C1E] dark:text-[#FAF8F5] placeholder:text-[#6B6760]/60 dark:placeholder:text-[#A8A29E]/60 focus:outline-none focus:border-[#0F766E] dark:focus:border-[#2DD4BF]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="bk-details" className="block text-xs font-medium text-[#6B6760] dark:text-[#A8A29E] mb-1.5">
                      System Scope or Fault Notes
                    </label>
                    <textarea
                      id="bk-details"
                      rows={3}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Describe number of switches, panel amperage (e.g. 100A 3-phase), or support issue..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] bg-white dark:bg-[#141416] text-sm text-[#1C1C1E] dark:text-[#FAF8F5] placeholder:text-[#6B6760]/60 dark:placeholder:text-[#A8A29E]/60 focus:outline-none focus:border-[#0F766E] dark:focus:border-[#2DD4BF]"
                    />
                  </div>

                  {bookingError && (
                    <p className="text-xs font-medium text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 rounded-lg px-3 py-2">
                      {bookingError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] rounded-lg bg-[#0F766E] text-[#FAF8F5] text-sm font-semibold hover:bg-[#115E59] transition-colors cursor-pointer"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    <span>Schedule Engineering Visit</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
