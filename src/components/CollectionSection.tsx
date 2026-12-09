import { Heart, Search, X } from 'lucide-react';
import { CATEGORY_LABELS, UI_COPY } from '../data/catalog';
import { CategoryId, Language, Product, SortOption } from '../types/store';
import { ProductCard } from './ProductCard';

interface CollectionSectionProps {
  lang: Language;
  products: Product[];
  activeCategory: CategoryId;
  searchQuery: string;
  sortBy: SortOption;
  showSavedOnly: boolean;
  wishlist: string[];
  onCategoryChange: (cat: CategoryId) => void;
  onSearchChange: (q: string) => void;
  onSortChange: (sort: SortOption) => void;
  onToggleSavedOnly: () => void;
  onResetFilters: () => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

const CATEGORIES: CategoryId[] = ['all', 'outerwear', 'tops', 'trousers', 'accessories'];

export function CollectionSection({
  lang,
  products,
  activeCategory,
  searchQuery,
  sortBy,
  showSavedOnly,
  wishlist,
  onCategoryChange,
  onSearchChange,
  onSortChange,
  onToggleSavedOnly,
  onResetFilters,
  onSelectProduct,
  onQuickAdd,
  onToggleWishlist,
}: CollectionSectionProps) {
  const copy = UI_COPY[lang].collection;

  return (
    <section id="collection" className="py-12 sm:py-16 border-t border-[#E4E1DA]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8">
          <div>
            <h2
              className="text-2xl sm:text-3xl font-semibold text-[#141413]"
              style={{ textWrap: 'balance' }}
            >
              {copy.heading}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#5E5B55] max-w-xl">
              {copy.subheading}
            </p>
          </div>
          <div className="text-xs text-[#6B6862] tabular-nums">
            {lang === 'ar'
              ? `عرض ${products.length} من ٦ قطع`
              : `Showing ${products.length} of 6 pieces`}
          </div>
        </div>

        {/* Interactive Filter, Search & Sort Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-[#E4E1DA]">
          {/* Segmented Category Filter Controls */}
          <div
            role="tablist"
            aria-label={lang === 'ar' ? 'تصنيفات الملابس' : 'Garment categories'}
            className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category && !showSavedOnly;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#141413] text-[#F7F6F3]'
                      : 'bg-[#ECE9E2] text-[#4A4843] hover:text-[#141413] hover:bg-[#E3DFD6]'
                  }`}
                >
                  {CATEGORY_LABELS[category][lang]}
                </button>
              );
            })}

            <button
              type="button"
              onClick={onToggleSavedOnly}
              aria-pressed={showSavedOnly}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showSavedOnly
                  ? 'bg-[#7A1F2B] text-white'
                  : 'bg-[#ECE9E2] text-[#4A4843] hover:text-[#141413]'
              }`}
            >
              <Heart
                className={`w-3.5 h-3.5 ${showSavedOnly ? 'fill-current' : ''}`}
                strokeWidth={1.6}
              />
              <span>{copy.savedOnly}</span>
              <span className="tabular-nums">({wishlist.length})</span>
            </button>
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <div className="relative flex-1 sm:w-64">
              <Search
                className={`w-4 h-4 text-[#6B6862] absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                  lang === 'ar' ? 'right-3' : 'left-3'
                }`}
                strokeWidth={1.6}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={copy.searchPlaceholder}
                aria-label={copy.searchPlaceholder}
                className={`w-full py-2 text-sm bg-white border border-[#DCD8CF] text-[#141413] placeholder:text-[#848078] focus:border-[#141413] focus:outline-none ${
                  lang === 'ar' ? 'pr-9 pl-8' : 'pl-9 pr-8'
                }`}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label={lang === 'ar' ? 'مسح البحث' : 'Clear search'}
                  className={`absolute top-1/2 -translate-y-1/2 text-[#6B6862] hover:text-[#141413] cursor-pointer ${
                    lang === 'ar' ? 'left-2.5' : 'right-2.5'
                  }`}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label={lang === 'ar' ? 'ترتيب المنتجات' : 'Sort products'}
              className="py-2 px-3 text-sm bg-white border border-[#DCD8CF] text-[#141413] focus:border-[#141413] focus:outline-none cursor-pointer"
            >
              <option value="featured">{copy.sortFeatured}</option>
              <option value="price_asc">{copy.sortPriceAsc}</option>
              <option value="price_desc">{copy.sortPriceDesc}</option>
            </select>
          </div>
        </div>

        {/* 3-Column Desktop Product Grid */}
        {products.length > 0 ? (
          <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                lang={lang}
                isWishlisted={wishlist.includes(product.id)}
                onSelect={onSelectProduct}
                onQuickAdd={onQuickAdd}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center max-w-md mx-auto">
            <p className="text-lg font-semibold text-[#141413]">{copy.emptyTitle}</p>
            <p className="mt-2 text-sm text-[#5E5B55]">{copy.emptyDesc}</p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-6 px-5 py-2.5 bg-[#141413] text-[#F7F6F3] text-sm font-medium hover:bg-[#7A1F2B] transition-colors cursor-pointer"
            >
              {copy.resetFilters}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
