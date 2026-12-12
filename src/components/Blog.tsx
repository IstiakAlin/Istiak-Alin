import { ArrowUpRight } from 'lucide-react';
import { ARTICLES, ArticleItem } from '../data/articles';
import { SafeImage } from './SafeImage';

interface BlogProps {
  onOpenArticle: (slug: string) => void;
}

export function ArticleCoverGraphic({ theme }: { theme: ArticleItem['visualTheme'] }) {
  return (
    <div className="w-full h-full bg-[#F2F2F2] flex items-center justify-center p-6">
      {theme === 'vision' && (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <rect x="24" y="24" width="272" height="192" fill="#FFFFFF" stroke="#080808" strokeWidth="1.5" />
          <line x1="24" y1="88" x2="296" y2="88" stroke="#E6E6E6" strokeWidth="1" />
          <line x1="24" y1="152" x2="296" y2="152" stroke="#E6E6E6" strokeWidth="1" />
          <line x1="114" y1="24" x2="114" y2="216" stroke="#E6E6E6" strokeWidth="1" />
          <line x1="205" y1="24" x2="205" y2="216" stroke="#E6E6E6" strokeWidth="1" />
          <rect x="92" y="64" width="136" height="112" fill="none" stroke="#315EFF" strokeWidth="2.2" />
          <circle cx="160" cy="120" r="28" fill="none" stroke="#080808" strokeWidth="1.5" />
          <circle cx="160" cy="120" r="4" fill="#315EFF" />
        </svg>
      )}
      {theme === 'engineering' && (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <rect x="28" y="34" width="112" height="172" fill="#FFFFFF" stroke="#080808" strokeWidth="1.5" />
          <rect x="176" y="34" width="116" height="76" fill="#080808" />
          <rect x="176" y="130" width="116" height="76" fill="#FFFFFF" stroke="#315EFF" strokeWidth="2" />
          <line x1="140" y1="72" x2="176" y2="72" stroke="#080808" strokeWidth="1.5" />
          <line x1="140" y1="168" x2="176" y2="168" stroke="#315EFF" strokeWidth="1.5" />
          <rect x="46" y="56" width="76" height="10" fill="#080808" />
          <rect x="46" y="78" width="60" height="8" fill="#E6E6E6" />
          <rect x="46" y="96" width="68" height="8" fill="#E6E6E6" />
        </svg>
      )}
      {theme === 'kan' && (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <path d="M28 180 C90 175, 110 54, 165 104 C220 154, 245 64, 292 72" fill="none" stroke="#315EFF" strokeWidth="2.5" />
          <path d="M28 135 C105 64, 185 184, 292 104" fill="none" stroke="#080808" strokeWidth="1.5" />
        </svg>
      )}
    </div>
  );
}

export function Blog({ onOpenArticle }: BlogProps) {
  return (
    <section id="articles" className="py-20 lg:py-28 border-t border-[#E6E6E6] bg-white">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display font-bold text-[#080808] text-[clamp(2.25rem,4.8vw,4rem)] leading-[1.05] tracking-[-0.03em] text-balance">
            Technical Notes &amp; Articles
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#858585] leading-[1.65]">
            Focused essays and engineering notes exploring Kolmogorov-Arnold Networks, computer vision pipelines, and software architecture.
          </p>
        </div>

        <div className="mt-14 lg:mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {ARTICLES.map((article) => (
            <article key={article.slug} className="group flex flex-col">
              <button
                type="button"
                onClick={() => onOpenArticle(article.slug)}
                className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315EFF]"
              >
                <div className="w-full aspect-[4/3] bg-[#F2F2F2] overflow-hidden border border-[#E6E6E6]">
                  {article.coverImage ? (
                    <SafeImage
                      src={article.coverImage}
                      alt={article.coverAlt || article.title}
                      title={article.title}
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.03]">
                      <ArticleCoverGraphic theme={article.visualTheme} />
                    </div>
                  )}
                </div>
              </button>

              <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs text-[#858585]">
                <span className="text-[#315EFF]">{article.category}</span>
                <span aria-hidden="true">·</span>
                <span>{article.statusLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>

              <h3 className="mt-2.5 font-display font-bold text-lg sm:text-xl text-[#080808] leading-[1.25] tracking-[-0.015em]">
                <button
                  type="button"
                  onClick={() => onOpenArticle(article.slug)}
                  className="text-left hover:text-[#315EFF] transition-colors cursor-pointer"
                >
                  {article.title}
                </button>
              </h3>

              <p className="mt-2.5 text-sm text-[#222222] leading-[1.6] flex-1">
                {article.excerpt}
              </p>

              <div className="mt-4 pt-3 border-t border-[#E6E6E6]">
                <button
                  type="button"
                  onClick={() => onOpenArticle(article.slug)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#080808] hover:text-[#315EFF] transition-colors cursor-pointer"
                >
                  <span>Read Article</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
