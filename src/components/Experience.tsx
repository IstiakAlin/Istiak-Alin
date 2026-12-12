import { EXPERIENCE } from '../data/experience';

export function Experience() {
  return (
    <section id="experience" className="py-20 lg:py-24 border-t border-[#E6E6E6] bg-white">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs text-[#858585]">Career &amp; Academic Trajectory</p>
            <h2 className="mt-3 font-display font-bold text-[#080808] text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.08] tracking-[-0.03em] text-balance">
              Professional Experience
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] text-[#858585] leading-[1.65] max-w-sm">
              Verified hands-on technical support, systems troubleshooting, and university deep learning research experience.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="relative pl-6 sm:pl-8 border-l border-[#E6E6E6] space-y-12">
              {EXPERIENCE.map((entry) => (
                <article key={entry.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] sm:-left-[37px] top-1.5 w-2.5 h-2.5 bg-[#080808]"
                  />

                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display font-bold text-xl text-[#080808]">
                      {entry.role}
                    </h3>
                    <span className="font-mono text-xs text-[#858585] tabular-nums">
                      {entry.period}
                    </span>
                  </div>

                  <p className="mt-1 font-mono text-xs text-[#315EFF]">
                    {entry.organization} · {entry.type}
                  </p>

                  <p className="mt-3 text-sm sm:text-[15px] text-[#222222] leading-[1.65]">
                    {entry.summary}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-[#222222]">
                    {entry.responsibilities.map((item, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <span className="font-mono text-xs text-[#858585] pt-0.5">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 font-mono text-xs text-[#858585]">
                    {entry.technologies.join(' · ')}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
