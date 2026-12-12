import { ArrowUpRight, Award, BookOpen, Cpu, GraduationCap } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/experience';

const ICONS = [BookOpen, GraduationCap, Award, Cpu];

export function Achievements() {
  return (
    <section id="achievements" className="py-20 lg:py-24 border-t border-[#E6E6E6] bg-white">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-[#858585]">Verified Milestones</p>
            <h2 className="mt-3 font-display font-bold text-[#080808] text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.08] tracking-[-0.03em] text-balance">
              Academic &amp; Technical Credibility
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] text-[#858585] leading-[1.65] max-w-md">
              Key academic credentials, peer-reviewed research milestones, and engineering deliverables verified across university and technical work.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {ACHIEVEMENTS.map((item, index) => {
              const Icon = ICONS[index % ICONS.length];
              return (
                <div
                  key={item.title}
                  className="p-6 bg-white border border-[#E6E6E6] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <Icon className="w-5 h-5 text-[#080808]" aria-hidden="true" />
                      <span className="font-mono text-[11px] text-[#858585]">
                        {item.category}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display font-bold text-lg text-[#080808]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#222222] leading-[1.6]">{item.detail}</p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#E6E6E6] flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-[#858585]">{item.meta}</span>
                    {item.href && (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-[#315EFF] hover:underline"
                      >
                        <span>Verify</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
