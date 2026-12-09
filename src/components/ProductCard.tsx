import { useState } from 'react';
import { Heart, Plus } from 'lucide-react';
import { CATEGORY_LABELS, formatPrice, UI_COPY } from '../data/catalog';
import { Language, Product } from '../types/store';

interface ProductCardProps {
  product: Product;
  lang: Language;
  isWishlisted: boolean;
  onSelect: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

function CashmereWeaveVisual({ name }: { name: string }) {
  return (
    <div className="w-full h-full bg-[#E8E4DC] flex flex-col justify-between p-6 relative overflow-hidden">
      <svg
        viewBox="0 0 300 360"
        className="w-full h-full opacity-90"
        aria-label={name}
      >
        <defs>
          <pattern
            id="twill-weave"
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(35)"
          >
            <line x1="0" y1="0" x2="0" y2="16" stroke="#141413" strokeWidth="1.2" strokeOpacity="0.14" />
            <line x1="8" y1="0" x2="8" y2="16" stroke="#7A1F2B" strokeWidth="0.9" strokeOpacity="0.18" />
          </pattern>
        </defs>
        <rect x="28" y="24" width="244" height="312" fill="#F4F1EA" stroke="#C9C3B8" strokeWidth="1" />
        <rect x="44" y="40" width="212" height="280" fill="url(#twill-weave)" />
        <line x1="44" y1="286" x2="256" y2="286" stroke="#141413" strokeWidth="1.2" strokeOpacity="0.4" />
        <line x1="44" y1="292" x2="256" y2="292" stroke="#7A1F2B" strokeWidth="1.2" strokeOpacity="0.55" />
        <text
          x="150"
          y="175"
          textAnchor="middle"
          fill="#141413"
          fontSize="24"
          fontFamily="Cormorant Garamond, Georgia, serif"
          letterSpacing="6"
        >
          MORIL
        </text>
        <text
          x="150"
          y="198"
          textAnchor="middle"
          fill="#5E5B55"
          fontSize="10"
          letterSpacing="3"
        >
          100% CASHMERE LOOM
        </text>
      </svg>
    </div>
  );
}

export function ProductCard({
  product,
  lang,
  isWishlisted,
  onSelect,
  onQuickAdd,
  onToggleWishlist,
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const copy = UI_COPY[lang].collection;
  const categoryName = CATEGORY_LABELS[product.category][lang];

  return (
    <article className="group flex flex-col">
      {/* Image Canvas: 65-75% visual weight, uniform 3:4 aspect ratio */}
      <div className="relative aspect-[3/4] w-full bg-[#EBE8E1] overflow-hidden">
        <button
          type="button"
          onClick={() => onSelect(product)}
          className="w-full h-full block text-start cursor-pointer"
          aria-label={product.name[lang]}
        >
          {product.isTextileArt || !product.image || imgError ? (
            <CashmereWeaveVisual name={product.name[lang]} />
          ) : (
            <img
              src={product.image}
              alt={product.name[lang]}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          )}
        </button>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={
            isWishlisted
              ? lang === 'ar'
                ? 'إزالة من المفضلة'
                : 'Remove from wishlist'
              : lang === 'ar'
                ? 'إضافة للمفضلة'
                : 'Save to wishlist'
          }
          className={`absolute top-3 ${lang === 'ar' ? 'left-3' : 'right-3'} w-10 h-10 flex items-center justify-center bg-[#F7F6F3]/90 hover:bg-white text-[#141413] transition-colors duration-150 cursor-pointer`}
        >
          <Heart
            className={`w-4 h-4 ${isWishlisted ? 'fill-[#7A1F2B] text-[#7A1F2B]' : ''}`}
            strokeWidth={1.6}
          />
        </button>

        {/* Subtle Hover Action Bar */}
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 opacity-100 sm:opacity-0 sm:translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-150">
          <button
            type="button"
            onClick={() => onSelect(product)}
            className="flex-1 py-2.5 px-3 bg-[#F7F6F3]/95 hover:bg-white text-[#141413] text-xs font-medium text-center transition-colors cursor-pointer whitespace-nowrap"
          >
            {copy.quickView}
          </button>
          <button
            type="button"
            onClick={() => onQuickAdd(product)}
            className="py-2.5 px-3.5 bg-[#141413] hover:bg-[#7A1F2B] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={1.8} />
            <span>{copy.quickAdd}</span>
          </button>
        </div>
      </div>

      {/* Identical Metadata Field Order across all cards (Zero-Pill Rule) */}
      <div className="pt-4 flex flex-col gap-1.5">
        <div className="flex items-center gap-2 text-xs text-[#6B6862]">
          <span>{categoryName}</span>
          <span aria-hidden="true">·</span>
          <span>{product.availability[lang]}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{product.sku}</span>
        </div>

        <button
          type="button"
          onClick={() => onSelect(product)}
          className="text-start text-base font-semibold text-[#141413] hover:text-[#7A1F2B] transition-colors cursor-pointer"
        >
          {product.name[lang]}
        </button>

        <div className="flex items-center justify-between gap-4 pt-0.5">
          <span className="text-[15px] font-medium text-[#141413] tabular-nums">
            {formatPrice(product.priceEgp, lang)}
          </span>

          {/* Colorway Swatches */}
          <div className="flex items-center gap-1.5" aria-label={lang === 'ar' ? 'الألوان المتاحة' : 'Available colorways'}>
            {product.colors.map((color) => (
              <span
                key={color.id}
                title={color.name[lang]}
                className="w-3 h-3 rounded-full border border-black/15"
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
