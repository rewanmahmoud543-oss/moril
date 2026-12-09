import { useEffect, useMemo, useState } from 'react';
import { AtelierSection } from './components/AtelierSection';
import { BagDrawer } from './components/BagDrawer';
import { CollectionSection } from './components/CollectionSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProductModal } from './components/ProductModal';
import { PRODUCTS, UI_COPY } from './data/catalog';
import { CartItem, CategoryId, Language, Product, SortOption } from './types/store';

const STORAGE_CART_KEY = 'moril_cart_v1';
const STORAGE_WISHLIST_KEY = 'moril_wishlist_v1';
const STORAGE_LANG_KEY = 'moril_lang_v1';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      return saved === 'en' ? 'en' : 'ar';
    } catch {
      return 'ar';
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CART_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_WISHLIST_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore storage failures
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage failures
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage failures
    }
  }, [wishlist]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      if (showSavedOnly && !wishlist.includes(product.id)) return false;
      if (!showSavedOnly && activeCategory !== 'all' && product.category !== activeCategory) {
        return false;
      }
      if (!query) return true;
      return (
        product.name.ar.toLowerCase().includes(query) ||
        product.name.en.toLowerCase().includes(query) ||
        product.subtitle.ar.toLowerCase().includes(query) ||
        product.subtitle.en.toLowerCase().includes(query) ||
        product.composition.ar.toLowerCase().includes(query) ||
        product.composition.en.toLowerCase().includes(query) ||
        product.sku.toLowerCase().includes(query)
      );
    });

    if (sortBy === 'price_asc') {
      return [...list].sort((a, b) => a.priceEgp - b.priceEgp);
    }
    if (sortBy === 'price_desc') {
      return [...list].sort((a, b) => b.priceEgp - a.priceEgp);
    }
    return list;
  }, [activeCategory, searchQuery, sortBy, showSavedOnly, wishlist]);

  const bagCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const handleAddToBag = (productId: string, size: string, colorId: string) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) =>
          item.productId === productId && item.size === size && item.colorId === colorId
      );
      if (existing) {
        return prev.map((item) =>
          item.productId === productId && item.size === size && item.colorId === colorId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { productId, size, colorId, quantity: 1 }];
    });

    const product = PRODUCTS.find((p) => p.id === productId);
    if (product) {
      setToastMessage(UI_COPY[lang].toastAdded.replace('{name}', product.name[lang]));
    }
  };

  const handleQuickAdd = (product: Product) => {
    const defaultSize = product.sizes.includes('M') ? 'M' : product.sizes[0];
    const defaultColor = product.colors[0].id;
    handleAddToBag(product.id, defaultSize, defaultColor);
  };

  const handleUpdateQty = (
    productId: string,
    size: string,
    colorId: string,
    delta: number
  ) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.size === size && item.colorId === colorId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, size: string, colorId: string) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(item.productId === productId && item.size === size && item.colorId === colorId)
      )
    );
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleResetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
    setSortBy('featured');
    setShowSavedOnly(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F3] text-[#141413]">
      <Navbar
        lang={lang}
        bagCount={bagCount}
        onOpenBag={() => setIsBagOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          lang={lang}
          onToggleLanguage={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
        />

        <CollectionSection
          lang={lang}
          products={filteredProducts}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          sortBy={sortBy}
          showSavedOnly={showSavedOnly}
          wishlist={wishlist}
          onCategoryChange={(cat) => {
            setShowSavedOnly(false);
            setActiveCategory(cat);
          }}
          onSearchChange={setSearchQuery}
          onSortChange={setSortBy}
          onToggleSavedOnly={() => setShowSavedOnly((prev) => !prev)}
          onResetFilters={handleResetFilters}
          onSelectProduct={setSelectedProduct}
          onQuickAdd={handleQuickAdd}
          onToggleWishlist={handleToggleWishlist}
        />

        <AtelierSection lang={lang} />
      </main>

      <Footer
        lang={lang}
        onToggleLanguage={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
      />

      <ProductModal
        product={selectedProduct}
        lang={lang}
        isWishlisted={
          selectedProduct ? wishlist.includes(selectedProduct.id) : false
        }
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
        onToggleWishlist={handleToggleWishlist}
      />

      <BagDrawer
        isOpen={isBagOpen}
        lang={lang}
        items={cart}
        onClose={() => setIsBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setCart([])}
      />

      {/* Minimal Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 ${lang === 'ar' ? 'left-5' : 'right-5'} z-40 px-4 py-3 bg-[#141413] text-[#F7F6F3] text-xs sm:text-sm font-medium shadow-lg flex items-center gap-4`}
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsBagOpen(true);
            }}
            className="underline underline-offset-4 text-[#EFECE3] hover:text-white cursor-pointer whitespace-nowrap"
          >
            {UI_COPY[lang].bagLabel}
          </button>
        </div>
      )}
    </div>
  );
}
