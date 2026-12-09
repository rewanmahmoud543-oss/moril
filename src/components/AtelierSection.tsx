import { UI_COPY } from '../data/catalog';
import { Language } from '../types/store';

interface AtelierSectionProps {
  lang: Language;
}

export function AtelierSection({ lang }: AtelierSectionProps) {
  const copy = UI_COPY[lang].atelier;

  return (
    <section id="atelier" className="bg-[#141413] text-[#F7F6F3] py-16 sm:py-24">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Atelier Craftsmanship & Material Standards */}
          <div className="lg:col-span-7">
            <p className="text-xs text-[#A8A39A] tracking-wide">{copy.kicker}</p>
            <h2
              className="mt-3 text-2xl sm:text-4xl font-semibold leading-tight text-[#F7F6F3]"
              style={{ textWrap: 'balance' }}
            >
              {copy.heading}
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#CCC8BF] leading-relaxed max-w-2xl">
              {copy.body}
            </p>

            {/* Quantitative Craftsmanship Strip */}
            <div className="mt-10 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-8">
              {copy.metrics.map((metric) => (
                <div key={metric.value}>
                  <div className="font-display text-3xl sm:text-4xl font-semibold text-[#F7F6F3] tabular-nums">
                    {metric.value}
                  </div>
                  <p className="mt-2 text-xs sm:text-sm text-[#B8B3AA] leading-relaxed">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Attributable Client Notes (No thick left borders, clean hairline frames) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h3 className="text-xs text-[#A8A39A] tracking-wide">
              {copy.testimonialsHeading}
            </h3>

            {copy.testimonials.map((item) => (
              <blockquote
                key={item.name}
                className="p-6 bg-[#1C1B19] border border-white/10"
              >
                <p className="text-sm sm:text-[15px] text-[#E8E4DC] leading-relaxed">
                  “{item.quote}”
                </p>
                <footer className="mt-4 pt-3 border-t border-white/10 flex flex-col gap-0.5">
                  <cite className="not-italic text-sm font-semibold text-[#F7F6F3]">
                    {item.name}
                  </cite>
                  <span className="text-xs text-[#9E9990]">{item.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
