import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/testimonials';
import { SafeImage } from './SafeImage';

export function Testimonials() {
  const [index, setIndex] = useState(0);

  if (TESTIMONIALS.length === 0) {
    return null;
  }

  const prev = () => setIndex((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === TESTIMONIALS.length - 1 ? 0 : i + 1));

  return (
    <section id="testimonials" className="py-20 lg:py-24 border-t border-[#E6E6E6] bg-white">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs text-[#858585]">Endorsements</p>
            <h2 className="mt-3 font-display font-bold text-[#080808] text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] tracking-[-0.03em]">
              Collaborator Notes
            </h2>
          </div>

          {TESTIMONIALS.length > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={prev}
                className="w-11 h-11 border border-[#E6E6E6] hover:border-[#080808] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={next}
                className="w-11 h-11 border border-[#E6E6E6] hover:border-[#080808] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <div className="mt-10 overflow-hidden">
          <div
            className="flex transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="w-full shrink-0 bg-[#F2F2F2] border border-[#E6E6E6] p-8 sm:p-10"
              >
                <Quote className="w-6 h-6 text-[#858585]" aria-hidden="true" />
                <blockquote className="mt-5 font-display text-lg sm:text-2xl text-[#080808] leading-[1.4] max-w-3xl">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-4">
                  {item.portraitSrc && (
                    <div className="w-12 h-12 overflow-hidden bg-white shrink-0">
                      <SafeImage src={item.portraitSrc} alt={item.name} />
                    </div>
                  )}
                  <div>
                    <div className="font-semibold text-sm text-[#080808]">{item.name}</div>
                    <div className="font-mono text-xs text-[#858585]">
                      {item.role} · {item.organization}
                    </div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
