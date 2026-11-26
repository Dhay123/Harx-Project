import React, { useEffect, useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { AboutPage } from './components/AboutPage';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { ContactPage } from './components/ContactPage';
import { FaqPage } from './components/FaqPage';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { ProductModal } from './components/ProductModal';
import { ProjectsPage } from './components/ProjectsPage';
import { ShopPage } from './components/ShopPage';
import { PageRoute, Product, ProductCategory } from './data/harxData';

const CART_STORAGE_KEY = 'harx_cart_v1';
const THEME_STORAGE_KEY = 'harx_theme_v1';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [shopCategory, setShopCategory] = useState<ProductCategory | 'All'>('All');
  const [buyerType, setBuyerType] = useState<'retail' | 'contractor'>('retail');
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return false;
    } catch {
      return false;
    }
  });
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [prefilledBookingNote, setPrefilledBookingNote] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  const navigateTo = (page: PageRoute) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateShopCategory = (category: ProductCategory | 'All') => {
    setShopCategory(category);
    setCurrentPage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToBooking = (note = '') => {
    if (note) {
      setPrefilledBookingNote(note);
    }
    setCurrentPage('home');
    setTimeout(() => {
      const el = document.getElementById('booking-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const handleAddToCart = (product: Product, qty = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { product, quantity: qty }];
    });

    setToastMessage(`${product.name} added to bag`);
    setTimeout(() => {
      setToastMessage((prev) => (prev === `${product.name} added to bag` ? null : prev));
    }, 3000);
  };

  const handleUpdateQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity: qty } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1C1C1E] dark:bg-[#141416] dark:text-[#FAF8F5] transition-colors duration-150">
      <Navbar
        currentPage={currentPage}
        onNavigate={navigateTo}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onNavigateShopCategory={navigateShopCategory}
            onAddToCart={handleAddToCart}
            onSelectProduct={setSelectedProduct}
            prefilledBookingNote={prefilledBookingNote}
          />
        )}

        {currentPage === 'shop' && (
          <ShopPage
            activeCategory={shopCategory}
            onCategoryChange={setShopCategory}
            buyerType={buyerType}
            onBuyerTypeChange={setBuyerType}
            onAddToCart={handleAddToCart}
            onSelectProduct={setSelectedProduct}
            onBookSurvey={() => navigateToBooking()}
          />
        )}

        {currentPage === 'projects' && (
          <ProjectsPage
            onBookSimilar={(projectTitle) =>
              navigateToBooking(`Interested in a similar engineering setup to: ${projectTitle}`)
            }
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            onNavigate={navigateTo}
            onBookSurvey={() => navigateToBooking()}
          />
        )}

        {currentPage === 'faq' && <FaqPage onNavigate={navigateTo} />}

        {currentPage === 'contact' && (
          <ContactPage onGoToBooking={() => navigateToBooking()} />
        )}
      </main>

      <Footer
        onNavigate={navigateTo}
        onNavigateShopCategory={(cat) => navigateShopCategory(cat)}
        onNavigateBooking={() => navigateToBooking()}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      {/* Cart & WhatsApp Checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        buyerType={buyerType}
        onBuyerTypeChange={setBuyerType}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onGoToShop={() => navigateShopCategory('All')}
      />

      {/* Product Specification Modal */}
      <ProductModal
        product={selectedProduct}
        buyerType={buyerType}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onBookInstall={(productName) =>
          navigateToBooking(`Requesting installation quote for: ${productName}`)
        }
      />

      {/* Non-intrusive Cart Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-3 px-4 py-3 rounded-xl bg-[#1C1C1E] dark:bg-[#242427] text-[#FAF8F5] shadow-lg border border-white/10 text-xs font-medium"
        >
          <Check className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0" />
          <span className="max-w-[220px] truncate">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="inline-flex items-center gap-1 text-[#FAF8F5] underline underline-offset-2 font-semibold hover:text-[#E7E1D8] cursor-pointer whitespace-nowrap"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Open Bag</span>
          </button>
        </div>
      )}
    </div>
  );
}
