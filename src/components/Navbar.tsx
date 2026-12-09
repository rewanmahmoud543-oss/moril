import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { UI_COPY } from '../data/catalog';
import { Language } from '../types/store';

interface NavbarProps {
  lang: Language;
  bagCount: number;
  onOpenBag: () => void;
}

export function Navbar({ lang, bagCount, onOpenBag }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const copy = UI_COPY[lang];

  const navLinks = [
    { href: '#campaign', label: copy.nav.campaign },
    { href: '#collection', label: copy.nav.collection },
    { href: '#atelier', label: copy.nav.atelier },
    { href: '#contact', label: copy.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F7F6F3]/95 backdrop-blur-sm border-b border-[#E4E1DA]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#campaign"
          className="font-display text-2xl font-semibold tracking-[0.22em] text-[#141413] whitespace-nowrap shrink-0"
        >
          {copy.brand}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A4843]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:text-[#141413] hover:border-[#141413] transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action (Shopping Bag) + Mobile menu trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium bg-[#141413] text-[#F7F6F3] hover:bg-[#7A1F2B] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" strokeWidth={1.6} />
            <span>{copy.bagLabel}</span>
            <span className="tabular-nums">({bagCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={lang === 'ar' ? 'فتح القائمة' : 'Toggle menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2.5 text-[#141413] hover:bg-[#EAE7E0] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label={lang === 'ar' ? 'قائمة الجوال' : 'Mobile navigation'}
          className="md:hidden border-t border-[#E4E1DA] bg-[#F7F6F3] px-4 py-3 flex items-center justify-between gap-4 overflow-x-auto"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-[#141413] whitespace-nowrap shrink-0 py-1.5"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
