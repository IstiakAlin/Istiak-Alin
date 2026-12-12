import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SafeImage } from './SafeImage';

interface AboutProps {
  onMoreAbout: () => void;
}

export function About({ onMoreAbout }: AboutProps) {
  return (
    <section id="about" className="py-16 lg:py-24 border-t border-[#E6E6E6] bg-white">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Portrait Column */}
          <div className="lg:col-span-5 bg-[#F2F2F2] overflow-hidden aspect-[4/5] lg:aspect-auto lg:min-h-[540px] max-h-[640px]">
            <SafeImage
              src={PROFILE.portraitSrc}
              alt={PROFILE.portraitAlt}
              title={PROFILE.fullName}
              loading="eager"
              className="w-full h-full object-cover object-[50%_16%]"
            />
          </div>

          {/* Editorial Bio & Academic Facts Column */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="font-mono text-xs text-[#858585]">Profile Introduction</p>
              <h2 className="mt-3 font-display font-bold text-[#080808] text-[clamp(2rem,4vw,3.5rem)] leading-[1.08] tracking-[-0.03em] text-balance">
                A little about me.
              </h2>

              <div className="mt-6 space-y-4 text-[#222222] text-[15px] sm:text-base leading-[1.7] max-w-[65ch]">
                {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E6E6E6]">
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {PROFILE.aboutFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono text-[11px] text-[#858585]">{fact.label}</dt>
                    <dd className="mt-1 text-sm font-medium text-[#080808]">{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={onMoreAbout}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#080808] hover:text-[#315EFF] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315EFF]"
                >
                  <span>Explore Research &amp; Experience</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
