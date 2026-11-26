import React from 'react';
import { ArrowRight } from 'lucide-react';
import { IMAGES, PageRoute } from '../data/harxData';
import { ResilientImage } from './ResilientImage';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
  onBookSurvey: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onBookSurvey }) => {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-14">
      {/* Intro Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch pb-12 border-b border-[#E7E1D8] dark:border-[#2E2E32]">
        <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
          <p className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
            About Harx Engineering
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#1C1C1E] dark:text-[#FAF8F5] tracking-tight leading-tight">
            Built to bridge reliable electrical supply and clean automation engineering
          </h1>
          <p className="text-sm sm:text-base text-[#6B6760] dark:text-[#A8A29E] leading-relaxed">
            Too many Nigerian building projects suffer from fragmented procurement: unverified switches bought from open markets, undersized cables, and contractors who disappear after commissioning. Harx was founded to fix that gap with a disciplined two-service model.
          </p>
          <p className="text-sm sm:text-base text-[#6B6760] dark:text-[#A8A29E] leading-relaxed">
            Whether you are a homeowner upgrading a 4-bedroom duplex with smart lighting and inverter-safe changeover, or an MEP contractor sourcing 50 coils of pure copper SWA cable and pre-wired distribution boards, Harx stands behind every component and connection.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={onBookSurvey}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0F766E] text-[#FAF8F5] text-sm font-semibold hover:bg-[#115E59] transition-colors cursor-pointer"
            >
              <span>Schedule a Site Survey</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="px-5 py-3 rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] bg-white dark:bg-[#1C1C1E] text-sm font-semibold text-[#1C1C1E] dark:text-[#FAF8F5] hover:bg-[#E7E1D8]/45 dark:hover:bg-[#242427] transition-colors cursor-pointer"
            >
              Browse Hardware Store
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-2xl overflow-hidden border border-[#E7E1D8] dark:border-[#2E2E32] bg-[#E7E1D8] dark:bg-[#242427] aspect-[16/10] lg:aspect-auto lg:h-full min-h-[300px]">
            <ResilientImage
              src={IMAGES.service}
              alt="Harx field engineer performing panel load diagnostics"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Two-Service Model */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-7 rounded-2xl bg-white dark:bg-[#1C1C1E] border border-[#E7E1D8] dark:border-[#2E2E32] space-y-3">
          <p className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">Service Pillar 01</p>
          <h2 className="text-xl font-bold text-[#1C1C1E] dark:text-[#FAF8F5]">
            Direct Hardware &amp; Contractor Supply
          </h2>
          <p className="text-sm text-[#6B6760] dark:text-[#A8A29E] leading-relaxed">
            We stock tested smart home accessories, Type-2 surge arresters, DIN-rail breakers, and true-gauge copper cables in our Lagos and Abuja warehouses. Every SKU is bench-verified prior to dispatch—no alloy substitutes or grey-market clones.
          </p>
        </div>

        <div className="p-7 rounded-2xl bg-white dark:bg-[#1C1C1E] border border-[#E7E1D8] dark:border-[#2E2E32] space-y-3">
          <p className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">Service Pillar 02</p>
          <h2 className="text-xl font-bold text-[#1C1C1E] dark:text-[#FAF8F5]">
            Engineering Design, Installation &amp; Support
          </h2>
          <p className="text-sm text-[#6B6760] dark:text-[#A8A29E] leading-relaxed">
            Our electrical and automation engineers prepare single-line diagrams, fabricate custom ATS/distribution panels to IEC 61439 standards, commission Zigbee local hubs, and maintain systems on long-term SLAs.
          </p>
        </div>
      </section>

      {/* Standards & Metrics */}
      <section className="pt-8 border-t border-[#E7E1D8] dark:border-[#2E2E32] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="space-y-1">
          <p className="text-2xl font-bold text-[#1C1C1E] dark:text-[#FAF8F5] tabular-nums">100%</p>
          <p className="text-sm font-semibold text-[#1C1C1E] dark:text-[#FAF8F5]">Factory Bench Testing</p>
          <p className="text-xs text-[#6B6760] dark:text-[#A8A29E]">
            Every custom changeover and split-bus panel undergoes insulation and phase-sequence testing before leaving our workshop.
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-2xl font-bold text-[#1C1C1E] dark:text-[#FAF8F5] tabular-nums">24 – 36 mo</p>
          <p className="text-sm font-semibold text-[#1C1C1E] dark:text-[#FAF8F5]">Hardware &amp; Panel Warranty</p>
          <p className="text-xs text-[#6B6760] dark:text-[#A8A29E]">
            Direct local replacement coverage in Nigeria without waiting months for overseas returns.
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-2xl font-bold text-[#1C1C1E] dark:text-[#FAF8F5] tabular-nums">2 Cities</p>
          <p className="text-sm font-semibold text-[#1C1C1E] dark:text-[#FAF8F5]">Lagos &amp; Abuja Desks</p>
          <p className="text-xs text-[#6B6760] dark:text-[#A8A29E]">
            In-house field teams operating out of Lekki Phase 1 and Maitama with nationwide project mobilization.
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-2xl font-bold text-[#1C1C1E] dark:text-[#FAF8F5] tabular-nums">140+</p>
          <p className="text-sm font-semibold text-[#1C1C1E] dark:text-[#FAF8F5]">Delivered Commissions</p>
          <p className="text-xs text-[#6B6760] dark:text-[#A8A29E]">
            Smart residences, diagnostic clinics, and multi-unit terrace estates powered safely.
          </p>
        </div>
      </section>
    </div>
  );
};
