import React, { useState } from 'react';
import { Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react';
import { PageRoute } from '../data/harxData';
import { HarxLogo } from './HarxLogo';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  cartCount: number;
  onOpenCart: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_ITEMS: { label: string; page: PageRoute }[] = [
  { label: 'Shop', page: 'shop' },
  { label: 'Projects', page: 'projects' },
  { label: 'About', page: 'about' },
  { label: 'FAQ', page: 'faq' },
  { label: 'Contact', page: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  cartCount,
  onOpenCart,
  isDark,
  onToggleTheme,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 dark:bg-[#141416]/95 backdrop-blur-sm border-b border-[#E7E1D8] dark:border-[#2E2E32]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <HarxLogo onClick={() => handleNav('home')} />

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNav(item.page)}
                className={`relative py-1 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F766E] ${
                  isActive
                    ? 'text-[#0F766E] dark:text-[#2DD4BF]'
                    : 'text-[#6B6760] dark:text-[#A8A29E] hover:text-[#1C1C1E] dark:hover:text-[#FAF8F5]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#0F766E] dark:bg-[#2DD4BF] transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Theme Switch */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] text-[#6B6760] dark:text-[#A8A29E] hover:text-[#1C1C1E] dark:hover:text-[#FAF8F5] hover:bg-[#E7E1D8]/45 dark:hover:bg-[#242427] transition-colors cursor-pointer"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[#1C1C1E] dark:bg-[#0F766E] text-[#FAF8F5] text-[13px] font-semibold hover:bg-[#0F766E] dark:hover:bg-[#115E59] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
            aria-label={`Open shopping bag with ${cartCount} items`}
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={1.75} />
            <span>Bag</span>
            <span className="tabular-nums">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] text-[#1C1C1E] dark:text-[#FAF8F5] hover:bg-[#E7E1D8]/50 dark:hover:bg-[#242427] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E7E1D8] dark:border-[#2E2E32] bg-[#FAF8F5] dark:bg-[#141416]">
          <nav className="max-w-[1200px] mx-auto px-4 py-3 flex flex-col gap-1" aria-label="Mobile navigation">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`text-left px-3 py-2.5 rounded-lg text-[15px] font-medium min-h-[44px] cursor-pointer ${
                currentPage === 'home'
                  ? 'bg-[#E7E1D8]/60 dark:bg-[#242427] text-[#0F766E] dark:text-[#2DD4BF]'
                  : 'text-[#1C1C1E] dark:text-[#FAF8F5] hover:bg-[#E7E1D8]/40 dark:hover:bg-[#242427]'
              }`}
            >
              Home
            </button>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNav(item.page)}
                className={`text-left px-3 py-2.5 rounded-lg text-[15px] font-medium min-h-[44px] cursor-pointer ${
                  currentPage === item.page
                    ? 'bg-[#E7E1D8]/60 dark:bg-[#242427] text-[#0F766E] dark:text-[#2DD4BF]'
                    : 'text-[#1C1C1E] dark:text-[#FAF8F5] hover:bg-[#E7E1D8]/40 dark:hover:bg-[#242427]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
