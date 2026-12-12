import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { ARTICLES } from '../data/articles';
import { ArticleCoverGraphic } from '../components/Blog';
import { SafeImage } from '../components/SafeImage';

interface ArticleDetailsProps {
  slug: string;
  onNavigate: (to: string, hash?: string) => void;
}

export function ArticleDetails({ slug, onNavigate }: ArticleDetailsProps) {
  const articleIndex = ARTICLES.findIndex((a) => a.slug === slug);
  const article = articleIndex >= 0 ? ARTICLES[articleIndex] : null;

  useEffect(() => {
    if (article) {
      document.title = `${article.title} — Istiak Ahmed Alin`;
    } else {
      document.title = 'Article Not Found — Istiak Ahmed Alin';
    }
    return () => {
      document.title = 'Istiak Ahmed Alin — Software Engineer, AI & ML, IEEE Researcher';
    };
  }, [article]);

  if (!article) {
    return (
      <main className="py-24 px-5 sm:px-8 lg:px-12 max-w-[1440px] mx-auto">
        <h1 className="font-display font-bold text-3xl text-[#080808]">Article not found</h1>
        <p className="mt-3 text-base text-[#858585]">
          The requested technical note could not be found.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/', 'articles')}
          className="mt-6 inline-flex items-center gap-2 bg-[#080808] text-white text-sm font-medium px-5 py-2.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Technical Notes</span>
        </button>
      </main>
    );
  }

  const nextArticle = ARTICLES[(articleIndex + 1) % ARTICLES.length];

  return (
    <main className="py-12 lg:py-20 bg-white">
      <article className="max-w-4xl mx-auto px-5 sm:px-8">
        <button
          type="button"
          onClick={() => onNavigate('/', 'articles')}
          className="inline-flex items-center gap-2 font-mono text-xs text-[#858585] hover:text-[#080808] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Technical Notes</span>
        </button>

        <header className="mt-8 pb-8 border-b border-[#E6E6E6]">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#858585]">
            <span className="text-[#315EFF]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.statusLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="mt-4 font-display font-bold text-[#080808] text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.08] tracking-[-0.03em] text-balance">
            {article.title}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#222222] leading-[1.65]">
            {article.excerpt}
          </p>
        </header>

        <div className="mt-10 aspect-[16/9] bg-[#F2F2F2] border border-[#E6E6E6] overflow-hidden">
          {article.coverImage ? (
            <SafeImage
              src={article.coverImage}
              alt={article.coverAlt || article.title}
              title={article.title}
              loading="eager"
              className="w-full h-full object-cover"
            />
          ) : (
            <ArticleCoverGraphic theme={article.visualTheme} />
          )}
        </div>

        <div className="mt-12 space-y-10">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display font-bold text-2xl text-[#080808]">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4 text-[15px] sm:text-base text-[#222222] leading-[1.75]">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-[#E6E6E6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="font-mono text-xs text-[#858585]">Next Technical Note</span>
          <button
            type="button"
            onClick={() => onNavigate(`/articles/${nextArticle.slug}`)}
            className="inline-flex items-center gap-2 font-display font-bold text-xl text-[#080808] hover:text-[#315EFF] transition-colors cursor-pointer text-left"
          >
            <span>{nextArticle.title}</span>
            <ArrowUpRight className="w-5 h-5 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </article>
    </main>
  );
}
