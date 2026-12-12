import { ArrowUpRight, BookMarked } from 'lucide-react';
import { FEATURED_PUBLICATION, ONGOING_RESEARCH } from '../data/publications';

function ArchitectureDiagram() {
  return (
    <div className="bg-[#F2F2F2] border border-[#E6E6E6] p-6 sm:p-8">
      <div className="flex items-center justify-between mb-6">
        <span className="font-mono text-xs text-[#080808]">
          VGG19-KAN Architecture Overview
        </span>
        <span className="font-mono text-[11px] text-[#858585]">Dataset: IP102</span>
      </div>

      <svg
        viewBox="0 0 760 220"
        role="img"
        aria-label="Diagram of VGG19-KAN architecture: IP102 Input Image to VGG19 Feature Extractor to Spatial Pooling to KAN Adaptive Spline Activation Layers to Pest Classification Output"
        className="w-full h-auto"
      >
        {/* Stage 1: Input */}
        <rect x="10" y="55" width="120" height="100" fill="#FFFFFF" stroke="#080808" strokeWidth="1.5" />
        <text x="70" y="96" textAnchor="middle" fill="#080808" fontSize="13" fontWeight="700" fontFamily="Archivo, sans-serif">
          IP102 Input
        </text>
        <text x="70" y="118" textAnchor="middle" fill="#858585" fontSize="11" fontFamily="IBM Plex Mono, monospace">
          Crop Pest RGB
        </text>

        {/* Arrow 1 */}
        <line x1="130" y1="105" x2="168" y2="105" stroke="#080808" strokeWidth="1.5" />
        <polygon points="168,100 176,105 168,110" fill="#080808" />

        {/* Stage 2: VGG19 Backbone */}
        <rect x="178" y="40" width="160" height="130" fill="#FFFFFF" stroke="#080808" strokeWidth="1.5" />
        <text x="258" y="84" textAnchor="middle" fill="#080808" fontSize="13" fontWeight="700" fontFamily="Archivo, sans-serif">
          VGG19 Backbone
        </text>
        <text x="258" y="106" textAnchor="middle" fill="#858585" fontSize="11" fontFamily="IBM Plex Mono, monospace">
          Conv Blocks 1-5
        </text>
        <text x="258" y="126" textAnchor="middle" fill="#858585" fontSize="11" fontFamily="IBM Plex Mono, monospace">
          Texture Hierarchy
        </text>

        {/* Arrow 2 */}
        <line x1="338" y1="105" x2="376" y2="105" stroke="#080808" strokeWidth="1.5" />
        <polygon points="376,100 384,105 376,110" fill="#080808" />

        {/* Stage 3: KAN Adaptive Spline Layers */}
        <rect x="386" y="30" width="204" height="150" fill="#FFFFFF" stroke="#315EFF" strokeWidth="2" />
        <text x="488" y="66" textAnchor="middle" fill="#315EFF" fontSize="13" fontWeight="700" fontFamily="Archivo, sans-serif">
          KAN Adaptive Layers
        </text>
        <text x="488" y="88" textAnchor="middle" fill="#222222" fontSize="11" fontFamily="IBM Plex Mono, monospace">
          Learnable B-Spline Edges
        </text>
        <path
          d="M 412 146 C 438 144, 452 104, 488 122 C 524 140, 542 106, 566 112"
          fill="none"
          stroke="#315EFF"
          strokeWidth="2"
        />
        <line x1="412" y1="154" x2="566" y2="154" stroke="#E6E6E6" strokeWidth="1" />

        {/* Arrow 3 */}
        <line x1="590" y1="105" x2="628" y2="105" stroke="#080808" strokeWidth="1.5" />
        <polygon points="628,100 636,105 628,110" fill="#080808" />

        {/* Stage 4: Output */}
        <rect x="638" y="55" width="112" height="100" fill="#080808" />
        <text x="694" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="Archivo, sans-serif">
          Classification
        </text>
        <text x="694" y="118" textAnchor="middle" fill="#E6E6E6" fontSize="11" fontFamily="IBM Plex Mono, monospace">
          Pest Species
        </text>
      </svg>
    </div>
  );
}

export function Research() {
  return (
    <section id="research" className="py-20 lg:py-28 border-t border-[#E6E6E6] bg-white">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E6E6E6]">
          <div>
            <p className="font-mono text-xs text-[#315EFF]">Published Academic Research</p>
            <h2 className="mt-3 font-display font-bold text-[#080808] text-[clamp(2.25rem,4.8vw,4rem)] leading-[1.05] tracking-[-0.03em] text-balance">
              Research &amp; Publications
            </h2>
          </div>

          <a
            href={FEATURED_PUBLICATION.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#080808] text-white text-sm font-medium px-6 py-3 hover:bg-[#315EFF] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <BookMarked className="w-4 h-4" aria-hidden="true" />
            <span>Read Publication on IEEE Xplore</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Featured IEEE Publication */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#858585]">
              <span className="text-[#315EFF] font-medium">{FEATURED_PUBLICATION.publisher}</span>
              <span aria-hidden="true">·</span>
              <span>Document {FEATURED_PUBLICATION.id}</span>
              <span aria-hidden="true">·</span>
              <span>{FEATURED_PUBLICATION.researchAreas.join(' / ')}</span>
            </div>

            <h3 className="mt-4 font-display font-bold text-[#080808] text-2xl sm:text-3xl leading-[1.2] tracking-[-0.02em] text-balance">
              {FEATURED_PUBLICATION.title}
            </h3>

            <div className="mt-6">
              <h4 className="font-mono text-xs text-[#858585]">Abstract Summary</h4>
              <p className="mt-2.5 text-[15px] sm:text-base text-[#222222] leading-[1.7]">
                {FEATURED_PUBLICATION.abstract}
              </p>
            </div>

            <div className="mt-8">
              <ArchitectureDiagram />
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="border-t border-[#E6E6E6] pt-6">
              <dl className="grid grid-cols-2 gap-6">
                <div>
                  <dt className="font-mono text-[11px] text-[#858585]">Architecture</dt>
                  <dd className="mt-1 font-display font-semibold text-base text-[#080808]">
                    {FEATURED_PUBLICATION.architecture}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] text-[#858585]">Benchmark Dataset</dt>
                  <dd className="mt-1 font-display font-semibold text-base text-[#080808]">
                    {FEATURED_PUBLICATION.dataset}
                  </dd>
                </div>
                <div className="col-span-2">
                  <dt className="font-mono text-[11px] text-[#858585]">Research Focus</dt>
                  <dd className="mt-1 text-sm font-medium text-[#080808]">
                    {FEATURED_PUBLICATION.topic}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="border-t border-[#E6E6E6] pt-6">
              <h4 className="font-mono text-xs text-[#858585]">Methodology</h4>
              <ul className="mt-3 space-y-3 text-sm text-[#222222] leading-[1.6]">
                {FEATURED_PUBLICATION.methodology.map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="font-mono text-xs text-[#315EFF] tabular-nums pt-0.5">
                      0{i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#E6E6E6] pt-6">
              <h4 className="font-mono text-xs text-[#858585]">Key Findings</h4>
              <ul className="mt-3 space-y-2.5 text-sm text-[#222222] leading-[1.6]">
                {FEATURED_PUBLICATION.findings.map((finding, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="font-mono text-xs text-[#080808] pt-0.5">—</span>
                    <span>{finding}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Clearly Separated Ongoing Research & Interests */}
        <div className="mt-16 pt-12 border-t border-[#E6E6E6]">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h3 className="font-display font-bold text-xl sm:text-2xl text-[#080808]">
              Ongoing Research &amp; Directions
            </h3>
            <span className="font-mono text-xs text-[#858585]">
              Exploratory work (distinct from peer-reviewed publications)
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            {ONGOING_RESEARCH.map((item) => (
              <div
                key={item.title}
                className="p-6 sm:p-8 bg-[#F2F2F2] border border-[#E6E6E6]"
              >
                <span className="font-mono text-[11px] text-[#315EFF]">{item.status}</span>
                <h4 className="mt-2 font-display font-semibold text-lg text-[#080808]">
                  {item.title}
                </h4>
                <p className="mt-2.5 text-sm text-[#222222] leading-[1.65]">{item.summary}</p>
                <p className="mt-4 font-mono text-xs text-[#858585]">
                  {item.focus.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
