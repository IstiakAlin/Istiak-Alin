import { SERVICES, ServiceCategory } from '../data/skills';

function ServiceIllustration({ type }: { type: ServiceCategory['visualType'] }) {
  return (
    <div
      aria-hidden="true"
      className="w-full sm:w-44 h-28 bg-[#F2F2F2] border border-[#E6E6E6] flex items-center justify-center p-3 shrink-0 transition-colors duration-200 group-hover:border-[#080808]"
    >
      {type === 'software' && (
        <svg viewBox="0 0 140 80" className="w-full h-full">
          <rect x="8" y="8" width="124" height="64" fill="#FFFFFF" stroke="#080808" strokeWidth="1.2" />
          <line x1="8" y1="22" x2="132" y2="22" stroke="#E6E6E6" strokeWidth="1.2" />
          <rect x="16" y="30" width="44" height="32" fill="#F2F2F2" stroke="#080808" strokeWidth="1" />
          <rect x="68" y="30" width="54" height="12" fill="#315EFF" />
          <rect x="68" y="48" width="54" height="14" fill="#F2F2F2" stroke="#080808" strokeWidth="1" />
        </svg>
      )}
      {type === 'ai' && (
        <svg viewBox="0 0 140 80" className="w-full h-full">
          <path d="M12 62 C36 60, 44 16, 70 34 C96 52, 108 18, 128 20" fill="none" stroke="#315EFF" strokeWidth="2" />
          <path d="M12 50 C42 22, 76 62, 128 32" fill="none" stroke="#080808" strokeWidth="1.4" />
          <circle cx="38" cy="40" r="3" fill="#080808" />
          <circle cx="70" cy="34" r="3.5" fill="#315EFF" />
          <circle cx="106" cy="24" r="3" fill="#080808" />
          <line x1="12" y1="68" x2="128" y2="68" stroke="#E6E6E6" strokeWidth="1" />
          <line x1="12" y1="12" x2="12" y2="68" stroke="#E6E6E6" strokeWidth="1" />
        </svg>
      )}
      {type === 'research' && (
        <svg viewBox="0 0 140 80" className="w-full h-full">
          <rect x="16" y="10" width="48" height="60" fill="#FFFFFF" stroke="#080808" strokeWidth="1.2" />
          <line x1="24" y1="22" x2="56" y2="22" stroke="#080808" strokeWidth="2" />
          <line x1="24" y1="30" x2="52" y2="30" stroke="#858585" strokeWidth="1.2" />
          <line x1="24" y1="37" x2="48" y2="37" stroke="#858585" strokeWidth="1.2" />
          <rect x="76" y="10" width="48" height="60" fill="#FFFFFF" stroke="#080808" strokeWidth="1.2" />
          <circle cx="100" cy="36" r="14" fill="none" stroke="#315EFF" strokeWidth="1.6" />
          <line x1="86" y1="58" x2="114" y2="58" stroke="#080808" strokeWidth="1.2" />
        </svg>
      )}
      {type === 'data' && (
        <svg viewBox="0 0 140 80" className="w-full h-full">
          <rect x="16" y="44" width="16" height="24" fill="#080808" />
          <rect x="40" y="30" width="16" height="38" fill="#FFFFFF" stroke="#080808" strokeWidth="1.2" />
          <rect x="64" y="18" width="16" height="50" fill="#315EFF" />
          <rect x="88" y="34" width="16" height="34" fill="#FFFFFF" stroke="#080808" strokeWidth="1.2" />
          <rect x="112" y="24" width="16" height="44" fill="#080808" />
        </svg>
      )}
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 border-t border-[#E6E6E6] bg-white">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display font-bold text-[#080808] text-[clamp(2.25rem,4.8vw,4rem)] leading-[1.05] tracking-[-0.03em] text-balance">
            Expertise &amp; Services
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#858585] leading-[1.65]">
            Structured technical capabilities spanning production software development, machine learning experimentation, and academic R&amp;D.
          </p>
        </div>

        <div className="mt-14 lg:mt-16 border-t border-[#E6E6E6]">
          {SERVICES.map((service) => (
            <div
              key={service.number}
              className="group py-8 lg:py-10 border-b border-[#E6E6E6] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start lg:items-center transition-colors duration-150 hover:bg-[#F2F2F2]/40 px-2 sm:px-4 -mx-2 sm:-mx-4"
            >
              <div className="lg:col-span-2">
                <span className="font-mono text-sm text-[#858585] tabular-nums group-hover:text-[#315EFF] transition-colors">
                  {service.number}
                </span>
              </div>

              <div className="lg:col-span-7">
                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#080808] tracking-[-0.02em]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-[15px] text-[#222222] leading-[1.65] max-w-[60ch]">
                  {service.description}
                </p>
                <p className="mt-3 font-mono text-xs text-[#858585]">
                  {service.capabilities.join(' · ')}
                </p>
              </div>

              <div className="lg:col-span-3 flex lg:justify-end">
                <ServiceIllustration type={service.visualType} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
