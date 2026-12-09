import { useEffect, useState } from 'react';
import { Heart, Ruler, X } from 'lucide-react';
import { CATEGORY_LABELS, formatPrice, UI_COPY } from '../data/catalog';
import { Language, Product } from '../types/store';

interface ProductModalProps {
  product: Product | null;
  lang: Language;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToBag: (productId: string, size: string, colorId: string) => void;
  onToggleWishlist: (productId: string) => void;
}

const SIZE_GUIDE_ROWS = [
  { size: 'XS', chest: '84–88', waist: '66–70', length: '66' },
  { size: 'S', chest: '89–94', waist: '71–76', length: '68' },
  { size: 'M', chest: '95–100', waist: '77–82', length: '70' },
  { size: 'L', chest: '101–106', waist: '83–89', length: '72' },
  { size: 'XL', chest: '107–112', waist: '90–96', length: '74' },
];

export function ProductModal({
  product,
  lang,
  isWishlisted,
  onClose,
  onAddToBag,
  onToggleWishlist,
}: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColorId, setSelectedColorId] = useState<string>('');
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes.includes('M') ? 'M' : product.sizes[0]);
      setSelectedColorId(product.colors[0].id);
      setShowSizeGuide(false);
      setImgError(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const copy = UI_COPY[lang].productModal;
  const activeColor =
    product.colors.find((c) => c.id === selectedColorId) ?? product.colors[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6 bg-black/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[100dvh] sm:max-h-[90vh] overflow-y-auto bg-[#F7F6F3] text-[#141413] grid grid-cols-1 md:grid-cols-12 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label={copy.close}
          className={`absolute top-4 ${lang === 'ar' ? 'left-4' : 'right-4'} z-10 w-10 h-10 flex items-center justify-center bg-white/90 hover:bg-[#141413] hover:text-white text-[#141413] transition-colors cursor-pointer`}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left / Start: Product Imagery */}
        <div className="md:col-span-6 bg-[#EBE8E1] aspect-[3/4] md:aspect-auto md:min-h-[520px] relative">
          {product.isTextileArt || !product.image || imgError ? (
            <div className="w-full h-full min-h-[380px] flex flex-col items-center justify-center p-10 bg-[#E8E4DC]">
              <div className="w-full max-w-[240px] aspect-[3/4] border border-[#C9C3B8] bg-[#F4F1EA] flex flex-col items-center justify-center p-6 text-center">
                <span className="font-display text-3xl tracking-[0.25em] text-[#141413]">
                  MORIL
                </span>
                <span className="mt-3 text-xs text-[#5E5B55]">
                  {product.composition[lang]}
                </span>
              </div>
            </div>
          ) : (
            <img
              src={product.image}
              alt={product.name[lang]}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-top"
            />
          )}
        </div>

        {/* Right / End: Contiguous Purchase Module */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#6B6862]">
              <span>{CATEGORY_LABELS[product.category][lang]}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{product.sku}</span>
              <span aria-hidden="true">·</span>
              <span>{product.availability[lang]}</span>
            </div>

            <h2
              id="product-modal-title"
              className="mt-2 text-2xl font-semibold text-[#141413]"
            >
              {product.name[lang]}
            </h2>

            <p className="mt-2 text-xl font-medium text-[#141413] tabular-nums">
              {formatPrice(product.priceEgp, lang)}
            </p>

            <p className="mt-4 text-sm text-[#4A4843] leading-relaxed">
              {product.description[lang]}
            </p>

            {/* Colorway Selection */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#141413]">{copy.selectColor}</span>
                <span className="text-[#5E5B55]">{activeColor.name[lang]}</span>
              </div>
              <div className="mt-2.5 flex items-center gap-2.5">
                {product.colors.map((color) => {
                  const selected = color.id === activeColor.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => setSelectedColorId(color.id)}
                      aria-label={color.name[lang]}
                      aria-pressed={selected}
                      className={`w-8 h-8 rounded-full transition-transform cursor-pointer ${
                        selected
                          ? 'ring-2 ring-[#141413] ring-offset-2 ring-offset-[#F7F6F3] scale-105'
                          : 'border border-black/20 hover:scale-105'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Size Selection + Size Guide */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#141413]">
                  {copy.selectSize}
                </span>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide((prev) => !prev)}
                  className="inline-flex items-center gap-1 text-xs text-[#5E5B55] hover:text-[#141413] transition-colors cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" strokeWidth={1.6} />
                  <span>{showSizeGuide ? copy.hideSizeGuide : copy.sizeGuide}</span>
                </button>
              </div>

              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={active}
                      className={`min-w-[46px] px-3 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#141413] text-white border-[#141413]'
                          : 'bg-white text-[#141413] border-[#D4D0C7] hover:border-[#141413]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {showSizeGuide && (
                <div className="mt-3 p-3 bg-white border border-[#E4E1DA] overflow-x-auto">
                  <table className="w-full text-xs text-start tabular-nums">
                    <thead>
                      <tr className="border-b border-[#E4E1DA] text-[#5E5B55]">
                        <th className="py-1.5 text-start font-medium">{copy.selectSize}</th>
                        <th className="py-1.5 text-start font-medium">{copy.chest}</th>
                        <th className="py-1.5 text-start font-medium">{copy.waist}</th>
                        <th className="py-1.5 text-start font-medium">{copy.length}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {SIZE_GUIDE_ROWS.map((row) => (
                        <tr key={row.size} className="border-b border-[#F0EDE6] last:border-0">
                          <td className="py-1.5 font-semibold text-[#141413]">{row.size}</td>
                          <td className="py-1.5 text-[#4A4843]">{row.chest}</td>
                          <td className="py-1.5 text-[#4A4843]">{row.waist}</td>
                          <td className="py-1.5 text-[#4A4843]">{row.length}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Fabric & Care Specifications */}
            <div className="mt-6 pt-5 border-t border-[#E4E1DA] space-y-2.5 text-xs">
              <div>
                <span className="font-semibold text-[#141413]">{copy.composition}: </span>
                <span className="text-[#4A4843]">{product.composition[lang]}</span>
              </div>
              <div>
                <span className="font-semibold text-[#141413]">{copy.care}: </span>
                <span className="text-[#4A4843]">{product.care[lang]}</span>
              </div>
            </div>
          </div>

          {/* Primary Purchase Actions */}
          <div className="pt-4 border-t border-[#E4E1DA] flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onAddToBag(product.id, selectedSize || product.sizes[0], activeColor.id);
                onClose();
              }}
              className="flex-1 py-3.5 px-5 bg-[#141413] hover:bg-[#7A1F2B] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {copy.addToBag}
            </button>

            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label={isWishlisted ? copy.savedItem : copy.saveItem}
              className={`px-4 py-3.5 border transition-colors cursor-pointer inline-flex items-center gap-2 text-xs font-medium ${
                isWishlisted
                  ? 'border-[#7A1F2B] text-[#7A1F2B] bg-white'
                  : 'border-[#CFCAC0] text-[#141413] bg-white hover:border-[#141413]'
              }`}
            >
              <Heart
                className={`w-4 h-4 ${isWishlisted ? 'fill-[#7A1F2B]' : ''}`}
                strokeWidth={1.6}
              />
              <span className="hidden sm:inline">
                {isWishlisted ? copy.savedItem : copy.saveItem}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
