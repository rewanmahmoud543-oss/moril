import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import {
  formatPrice,
  FREE_SHIPPING_THRESHOLD_EGP,
  PRODUCTS,
  PROMO_CODE,
  PROMO_DISCOUNT_RATE,
  STANDARD_SHIPPING_EGP,
  UI_COPY,
} from '../data/catalog';
import { CartItem, Language, OrderReceipt } from '../types/store';

interface BagDrawerProps {
  isOpen: boolean;
  lang: Language;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, size: string, colorId: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string, colorId: string) => void;
  onClearBag: () => void;
}

type CheckoutStep = 'cart' | 'checkout' | 'confirmed';

export function BagDrawer({
  isOpen,
  lang,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}: BagDrawerProps) {
  const [step, setStep] = useState<CheckoutStep>('cart');
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState(false);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card'>('cod');
  const [formError, setFormError] = useState('');
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && step === 'confirmed' && items.length > 0) {
      setStep('cart');
    }
  }, [isOpen, step, items.length]);

  if (!isOpen) return null;

  const copy = UI_COPY[lang].bag;

  const detailedItems = items
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return null;
      const color =
        product.colors.find((c) => c.id === item.colorId) ?? product.colors[0];
      return { ...item, product, color };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = detailedItems.reduce(
    (sum, item) => sum + item.product.priceEgp * item.quantity,
    0
  );
  const discount = promoApplied ? Math.round(subtotal * PROMO_DISCOUNT_RATE) : 0;
  const discountedSubtotal = subtotal - discount;
  const shipping =
    detailedItems.length === 0 || discountedSubtotal >= FREE_SHIPPING_THRESHOLD_EGP
      ? 0
      : STANDARD_SHIPPING_EGP;
  const total = discountedSubtotal + shipping;
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD_EGP - discountedSubtotal
  );
  const progressPct = Math.min(
    100,
    Math.round((discountedSubtotal / FREE_SHIPPING_THRESHOLD_EGP) * 100)
  );

  const handleApplyPromo = (e: FormEvent) => {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === PROMO_CODE) {
      setPromoApplied(true);
      setPromoError(false);
    } else {
      setPromoApplied(false);
      setPromoError(true);
    }
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !city.trim() || !address.trim()) {
      setFormError(
        lang === 'ar'
          ? 'يرجى استكمال جميع بيانات التوصيل المطلوبة.'
          : 'Please complete all required delivery fields.'
      );
      return;
    }

    const orderNum = `#MR-${Math.floor(1000 + Math.random() * 9000)}`;
    const newReceipt: OrderReceipt = {
      orderNumber: orderNum,
      createdAt: new Date().toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US'),
      customerName: fullName.trim(),
      phone: phone.trim(),
      city: city.trim(),
      address: address.trim(),
      paymentMethod,
      items: detailedItems.map((entry) => ({
        name: entry.product.name[lang],
        size: entry.size,
        color: entry.color.name[lang],
        quantity: entry.quantity,
        unitPrice: entry.product.priceEgp,
      })),
      subtotal,
      discount,
      shipping,
      total,
    };

    setReceipt(newReceipt);
    setFormError('');
    setStep('confirmed');
    onClearBag();
    setPromoApplied(false);
    setPromoInput('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={copy.title}
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-[#F7F6F3] text-[#141413] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[#E4E1DA] flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-[#141413]">
            {step === 'checkout'
              ? copy.checkoutTitle
              : step === 'confirmed'
                ? copy.orderConfirmedTitle
                : copy.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق الحقيبة' : 'Close bag'}
            className="w-9 h-9 flex items-center justify-center hover:bg-[#E8E4DC] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && receipt ? (
            <div className="py-4 space-y-6">
              <div className="p-5 bg-white border border-[#DCD8CF]">
                <div className="flex items-center gap-2.5 text-[#1F4E37]">
                  <CheckCircle2 className="w-5 h-5 shrink-0" strokeWidth={1.75} />
                  <span className="text-sm font-semibold">{copy.orderConfirmedTitle}</span>
                </div>
                <p className="mt-2 text-xs text-[#5E5B55] tabular-nums">
                  {copy.orderConfirmedSubtitle.replace('{order}', receipt.orderNumber)}
                </p>

                <div className="mt-4 pt-4 border-t border-[#E4E1DA] space-y-1.5 text-xs text-[#4A4843]">
                  <p>
                    <strong className="text-[#141413]">{copy.fullName}:</strong>{' '}
                    {receipt.customerName}
                  </p>
                  <p className="tabular-nums">
                    <strong className="text-[#141413]">{copy.phone}:</strong> {receipt.phone}
                  </p>
                  <p>
                    <strong className="text-[#141413]">{copy.city}:</strong> {receipt.city} —{' '}
                    {receipt.address}
                  </p>
                  <p>
                    <strong className="text-[#141413]">{copy.paymentMethod}:</strong>{' '}
                    {receipt.paymentMethod === 'cod' ? copy.cod : copy.card}
                  </p>
                </div>
              </div>

              <div className="space-y-3 border-t border-[#E4E1DA] pt-4">
                {receipt.items.map((item, idx) => (
                  <div
                    key={`${item.name}-${idx}`}
                    className="flex items-start justify-between gap-4 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-[#141413]">{item.name}</p>
                      <p className="text-[#6B6862]">
                        {item.color} · {item.size} × {item.quantity}
                      </p>
                    </div>
                    <span className="font-medium text-[#141413] tabular-nums shrink-0">
                      {formatPrice(item.unitPrice * item.quantity, lang)}
                    </span>
                  </div>
                ))}

                <div className="pt-3 border-t border-[#E4E1DA] flex items-center justify-between text-sm font-semibold text-[#141413]">
                  <span>{copy.total}</span>
                  <span className="tabular-nums">{formatPrice(receipt.total, lang)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setStep('cart');
                  setReceipt(null);
                  onClose();
                }}
                className="w-full py-3 bg-[#141413] text-white text-sm font-medium hover:bg-[#7A1F2B] transition-colors cursor-pointer"
              >
                {copy.doneCta}
              </button>
            </div>
          ) : detailedItems.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-base font-semibold text-[#141413]">{copy.emptyTitle}</p>
              <p className="mt-2 text-sm text-[#5E5B55]">{copy.emptyDesc}</p>
              <a
                href="#collection"
                onClick={onClose}
                className="mt-6 inline-block px-5 py-2.5 bg-[#141413] text-white text-sm font-medium hover:bg-[#7A1F2B] transition-colors"
              >
                {copy.browseCta}
              </a>
            </div>
          ) : step === 'cart' ? (
            <div className="space-y-5">
              {/* Free Shipping Progress */}
              <div className="p-3.5 bg-white border border-[#E4E1DA]">
                <p className="text-xs text-[#4A4843]">
                  {remainingForFreeShipping === 0
                    ? copy.freeShippingReached
                    : copy.freeShippingRemaining.replace(
                        '{amount}',
                        remainingForFreeShipping.toLocaleString(
                          lang === 'ar' ? 'ar-EG' : 'en-US'
                        )
                      )}
                </p>
                <div className="mt-2 h-1.5 w-full bg-[#EAE7E0] overflow-hidden">
                  <div
                    className="h-full bg-[#141413] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              {/* Itemized Bag List */}
              <ul className="divide-y divide-[#E4E1DA]">
                {detailedItems.map((entry) => (
                  <li
                    key={`${entry.productId}-${entry.size}-${entry.colorId}`}
                    className="py-4 flex gap-4"
                  >
                    <div className="w-20 h-26 bg-[#EBE8E1] shrink-0 overflow-hidden">
                      {entry.product.image && !entry.product.isTextileArt ? (
                        <img
                          src={entry.product.image}
                          alt={entry.product.name[lang]}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-[#E8E4DC] font-display text-xs tracking-widest text-[#141413]">
                          MORIL
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-semibold text-[#141413] truncate">
                            {entry.product.name[lang]}
                          </h3>
                          <button
                            type="button"
                            onClick={() =>
                              onRemoveItem(entry.productId, entry.size, entry.colorId)
                            }
                            aria-label={copy.remove}
                            className="text-[#7A766E] hover:text-[#7A1F2B] transition-colors cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-4 h-4" strokeWidth={1.6} />
                          </button>
                        </div>
                        <p className="mt-0.5 text-xs text-[#6B6862]">
                          {entry.color.name[lang]} · {entry.size}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-[#D4D0C7] bg-white">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQty(entry.productId, entry.size, entry.colorId, -1)
                            }
                            aria-label={lang === 'ar' ? 'تقليل الكمية' : 'Decrease quantity'}
                            className="w-8 h-8 flex items-center justify-center hover:bg-[#F0EDE6] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-medium tabular-nums">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQty(entry.productId, entry.size, entry.colorId, 1)
                            }
                            aria-label={lang === 'ar' ? 'زيادة الكمية' : 'Increase quantity'}
                            className="w-8 h-8 flex items-center justify-center hover:bg-[#F0EDE6] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-medium text-[#141413] tabular-nums">
                          {formatPrice(entry.product.priceEgp * entry.quantity, lang)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Promo Code Form */}
              <form onSubmit={handleApplyPromo} className="pt-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value);
                      if (promoError) setPromoError(false);
                    }}
                    placeholder={copy.promoPlaceholder}
                    aria-label={copy.promoPlaceholder}
                    className="flex-1 px-3 py-2 text-xs bg-white border border-[#CFCAC0] text-[#141413] focus:border-[#141413] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#ECE9E2] hover:bg-[#141413] hover:text-white text-xs font-medium text-[#141413] transition-colors cursor-pointer"
                  >
                    {copy.applyPromo}
                  </button>
                </div>
                {promoApplied && (
                  <p className="mt-1.5 text-xs text-[#1F4E37]">{copy.promoApplied}</p>
                )}
                {promoError && (
                  <p className="mt-1.5 text-xs text-[#7A1F2B]">{copy.promoInvalid}</p>
                )}
              </form>
            </div>
          ) : (
            /* Checkout Step */
            <form id="moril-checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#141413] mb-1">
                  {copy.fullName}
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#CFCAC0] focus:border-[#141413] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#141413] mb-1">
                  {copy.phone}
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#CFCAC0] focus:border-[#141413] focus:outline-none tabular-nums"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#141413] mb-1">
                  {copy.city}
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#CFCAC0] focus:border-[#141413] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#141413] mb-1">
                  {copy.address}
                </label>
                <textarea
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#CFCAC0] focus:border-[#141413] focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-[#141413] mb-2">
                  {copy.paymentMethod}
                </span>
                <div className="space-y-2">
                  <label className="flex items-center gap-2.5 p-3 bg-white border border-[#CFCAC0] cursor-pointer text-xs font-medium">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="accent-[#141413]"
                    />
                    <span>{copy.cod}</span>
                  </label>
                  <label className="flex items-center gap-2.5 p-3 bg-white border border-[#CFCAC0] cursor-pointer text-xs font-medium">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                      className="accent-[#141413]"
                    />
                    <span>{copy.card}</span>
                  </label>
                </div>
              </div>

              {formError && (
                <p className="text-xs font-medium text-[#7A1F2B]" role="alert">
                  {formError}
                </p>
              )}
            </form>
          )}
        </div>

        {/* Drawer Footer Totals & Primary Checkout CTA */}
        {detailedItems.length > 0 && step !== 'confirmed' && (
          <div className="px-6 py-5 border-t border-[#E4E1DA] bg-white space-y-3">
            <div className="space-y-1.5 text-xs text-[#5E5B55]">
              <div className="flex items-center justify-between">
                <span>{copy.subtotal}</span>
                <span className="tabular-nums text-[#141413]">
                  {formatPrice(subtotal, lang)}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex items-center justify-between text-[#1F4E37]">
                  <span>{copy.discount}</span>
                  <span className="tabular-nums">- {formatPrice(discount, lang)}</span>
                </div>
              )}
              <div className="flex items-center justify-between">
                <span>{copy.shipping}</span>
                <span className="tabular-nums text-[#141413]">
                  {shipping === 0 ? copy.free : formatPrice(shipping, lang)}
                </span>
              </div>
              <div className="pt-2 border-t border-[#E4E1DA] flex items-center justify-between text-sm font-semibold text-[#141413]">
                <span>{copy.total}</span>
                <span className="tabular-nums">{formatPrice(total, lang)}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3.5 bg-[#141413] hover:bg-[#7A1F2B] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {copy.proceedCheckout}
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="px-4 py-3.5 border border-[#CFCAC0] text-xs font-medium text-[#141413] hover:border-[#141413] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copy.backToBag}
                </button>
                <button
                  type="submit"
                  form="moril-checkout-form"
                  className="flex-1 py-3.5 bg-[#141413] hover:bg-[#7A1F2B] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {copy.confirmOrder}
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
