import { useState } from 'react';
import { ArrowDownLeft, ArrowDownRight, Globe } from 'lucide-react';
import { HERO_CAMPAIGN_IMAGE, UI_COPY } from '../data/catalog';
import { Language } from '../types/store';

interface HeroSectionProps {
  lang: Language;
  onToggleLanguage: () => void;
}

export function HeroSection({ lang, onToggleLanguage }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);
  const copy = UI_COPY[lang].hero;

  return (
    <section id="campaign" className="pt-4 sm:pt-6 pb-10 sm:pb-14">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        {/* Top Utility Micro-Row above Hero Frame (Language switcher lives here, outside Header) */}
        <div className="flex items-center justify-between gap-4 pb-3 text-xs text-[#5E5B55]">
          <span className="truncate">{copy.season}</span>
          <button
            type="button"
            onClick={onToggleLanguage}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#141413] hover:text-[#7A1F2B] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
          >
            <Globe className="w-3.5 h-3.5" strokeWidth={1.6} />
            <span>{copy.langSwitch}</span>
          </button>
        </div>

        {/* 16:9 Architectural Campaign Showcase */}
        <div className="relative w-full overflow-hidden bg-[#232220] aspect-[4/5] sm:aspect-[16/9] max-h-[680px]">
          {!imgError ? (
            <img
              src={HERO_CAMPAIGN_IMAGE}
              alt={
                lang === 'ar'
                  ? 'حملة دار موريل للأزياء المعاصرة خريف وشتاء ٢٠٢٦'
                  : 'MORIL Autumn Winter 2026 architectural tailoring campaign'
              }
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#2B2926] via-[#1C1B19] to-[#141413] flex items-center justify-center">
              <span className="font-display text-5xl tracking-[0.25em] text-[#E4E1DA]/40">
                MORIL
              </span>
            </div>
          )}

          {/* Measured Contrast Scrim for WCAG AA readability */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10"
          />

          {/* Dominant Focal Typography & Single Primary CTA */}
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1
                className="text-white font-semibold leading-[1.15] tracking-tight"
                style={{
                  fontSize: 'clamp(1.85rem, 3.8vw, 3.5rem)',
                  textWrap: 'balance',
                }}
              >
                {copy.headline}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#E6E3DC] max-w-xl leading-relaxed">
                {copy.subcopy}
              </p>
            </div>

            <div className="flex items-center gap-5 shrink-0">
              <a
                href="#collection"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#F7F6F3] text-[#141413] text-sm font-semibold hover:bg-[#7A1F2B] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>{copy.primaryCta}</span>
                {lang === 'ar' ? (
                  <ArrowDownLeft className="w-4 h-4" strokeWidth={1.75} />
                ) : (
                  <ArrowDownRight className="w-4 h-4" strokeWidth={1.75} />
                )}
              </a>

              <a
                href="#atelier"
                className="text-sm font-medium text-[#F7F6F3] border-b border-[#F7F6F3]/60 hover:border-white py-1 transition-colors whitespace-nowrap shrink-0"
              >
                {copy.secondaryCta}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
