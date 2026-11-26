import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { HARX_DISPLAY_PHONE, HARX_EMAIL, PageRoute, ProductCategory, WHATSAPP_PHONE } from '../data/harxData';
import { HarxLogo } from './HarxLogo';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onNavigateShopCategory: (cat: ProductCategory) => void;
  onNavigateBooking: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onNavigateShopCategory,
  onNavigateBooking,
  isDark,
  onToggleTheme,
}) => {
  return (
    <footer className="bg-[#1C1C1E] dark:bg-[#0D0D0F] text-[#FAF8F5] border-t border-[#2C2C2E]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-4 space-y-4">
            <HarxLogo inverted onClick={() => onNavigate('home')} />
            <p className="text-sm text-[#FAF8F5]/75 leading-relaxed max-w-xs">
              Electrical engineering, smart home automation, and industrial control panels built and supported across Nigeria.
            </p>
            <div className="text-xs text-[#FAF8F5]/60 space-y-1">
              <p>Lagos Desk: Plot 14 Admiralty Way, Lekki Phase 1</p>
              <p>Abuja Desk: 22 Gana Street, Maitama, FCT</p>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#FAF8F5]">Hardware Store</h3>
            <ul className="space-y-2 text-sm text-[#FAF8F5]/70">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateShopCategory('Smart Accessories')}
                  className="hover:text-[#FAF8F5] transition-colors cursor-pointer text-left"
                >
                  Smart Accessories
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateShopCategory('Control Panels')}
                  className="hover:text-[#FAF8F5] transition-colors cursor-pointer text-left"
                >
                  Control Panels
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateShopCategory('Electrical Supplies')}
                  className="hover:text-[#FAF8F5] transition-colors cursor-pointer text-left"
                >
                  Electrical Supplies
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onNavigateBooking}
                  className="hover:text-[#FAF8F5] transition-colors cursor-pointer text-left"
                >
                  Book Site Survey
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-[#FAF8F5]">Company</h3>
            <ul className="space-y-2 text-sm text-[#FAF8F5]/70">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="hover:text-[#FAF8F5] transition-colors cursor-pointer text-left"
                >
                  Projects
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#FAF8F5] transition-colors cursor-pointer text-left"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('faq')}
                  className="hover:text-[#FAF8F5] transition-colors cursor-pointer text-left"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#FAF8F5] transition-colors cursor-pointer text-left"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#FAF8F5]">Engineering Desk</h3>
            <div className="space-y-2 text-sm text-[#FAF8F5]/70">
              <p className="tabular-nums">{HARX_DISPLAY_PHONE}</p>
              <p>{HARX_EMAIL}</p>
              <p className="text-xs text-[#FAF8F5]/55">Mon – Sat · 08:00 – 18:00 WAT</p>
              <div className="pt-2 flex flex-wrap items-center gap-2">
                <a
                  href={`https://wa.me/${WHATSAPP_PHONE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 rounded-lg bg-[#0F766E] text-[#FAF8F5] text-xs font-semibold hover:bg-[#115E59] transition-colors"
                >
                  Message on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/15 text-xs font-medium text-[#FAF8F5]/85 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                  <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FAF8F5]/55">
          <p>© {new Date().getFullYear()} Harx Engineering Ltd. All rights reserved.</p>
          <p>Lagos · Abuja · Port Harcourt · IEC &amp; COREN Aligned</p>
        </div>
      </div>
    </footer>
  );
};
