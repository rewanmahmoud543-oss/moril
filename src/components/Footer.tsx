import { FormEvent, useState } from 'react';
import { Globe } from 'lucide-react';
import { UI_COPY } from '../data/catalog';
import { Language } from '../types/store';

interface FooterProps {
  lang: Language;
  onToggleLanguage: () => void;
}

export function Footer({ lang, onToggleLanguage }: FooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const copy = UI_COPY[lang].footer;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setEmail('');
  };

  return (
    <footer id="contact" className="bg-[#EFECE6] text-[#141413] border-t border-[#DCD8CF]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#DCD8CF]">
          {/* Brand Summary */}
          <div className="md:col-span-4">
            <a
              href="#campaign"
              className="font-display text-2xl font-semibold tracking-[0.22em] text-[#141413]"
            >
              MORIL
            </a>
            <p className="mt-3 text-sm text-[#5E5B55] max-w-xs leading-relaxed">
              {copy.tagline}
            </p>
            <button
              type="button"
              onClick={onToggleLanguage}
              className="mt-5 inline-flex items-center gap-2 px-3 py-1.5 border border-[#CFCAC0] bg-[#F7F6F3] text-xs font-medium text-[#141413] hover:border-[#141413] transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" strokeWidth={1.6} />
              <span>{lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}</span>
            </button>
          </div>

          {/* Atelier Location */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold text-[#141413] tracking-wide">
              {copy.addressTitle}
            </h3>
            <p className="mt-3 text-sm text-[#4A4843] leading-relaxed">{copy.address}</p>
            <a
              href={`mailto:${copy.contactEmail}`}
              className="mt-2 inline-block text-sm font-medium text-[#141413] border-b border-[#141413]/40 hover:border-[#7A1F2B] hover:text-[#7A1F2B] transition-colors"
            >
              {copy.contactEmail}
            </a>
          </div>

          {/* Private Release Newsletter */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold text-[#141413] tracking-wide">
              {copy.newsletterTitle}
            </h3>
            <p className="mt-3 text-sm text-[#4A4843] leading-relaxed">
              {copy.newsletterDesc}
            </p>

            <form onSubmit={handleSubmit} className="mt-4 flex items-stretch gap-2" noValidate>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder={copy.emailPlaceholder}
                aria-label={copy.emailPlaceholder}
                className="flex-1 min-w-0 px-3 py-2.5 text-sm bg-white border border-[#CFCAC0] text-[#141413] placeholder:text-[#848078] focus:border-[#141413] focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2.5 bg-[#141413] text-[#F7F6F3] text-sm font-medium hover:bg-[#7A1F2B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copy.subscribe}
              </button>
            </form>

            {status === 'success' && (
              <p className="mt-2 text-xs font-medium text-[#1F4E37]" role="status">
                {copy.subscribed}
              </p>
            )}
            {status === 'error' && (
              <p className="mt-2 text-xs font-medium text-[#7A1F2B]" role="alert">
                {copy.invalidEmail}
              </p>
            )}
          </div>
        </div>

        {/* Quiet Footer Bottom Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6B6862]">
          <p>{copy.rights}</p>
          <div className="flex items-center gap-5">
            <a href="#campaign" className="hover:text-[#141413] transition-colors">
              {UI_COPY[lang].nav.campaign}
            </a>
            <a href="#collection" className="hover:text-[#141413] transition-colors">
              {UI_COPY[lang].nav.collection}
            </a>
            <a href="#atelier" className="hover:text-[#141413] transition-colors">
              {UI_COPY[lang].nav.atelier}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
