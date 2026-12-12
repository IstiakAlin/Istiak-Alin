import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';

interface FooterProps {
  onNavigate: (to: string, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const liveWebsites = PROJECTS.filter((p) => p.liveUrl);

  return (
    <footer className="border-t border-[#E6E6E6] bg-white pt-16 pb-6">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#E6E6E6]">
          <div className="md:col-span-4">
            <p className="font-display font-bold text-lg text-[#080808]">{PROFILE.fullName}</p>
            <p className="mt-2 text-sm text-[#858585] max-w-sm leading-[1.6]">
              {PROFILE.roleLine}. Designing modern web applications and researching applied pattern recognition.
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="mt-4 inline-block font-mono text-xs text-[#080808] hover:text-[#315EFF] transition-colors"
            >
              {PROFILE.email}
            </a>
            <div className="mt-4 flex flex-wrap gap-4">
              {PROFILE.socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#858585] hover:text-[#080808] transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs text-[#858585]">Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Home', hash: undefined },
                { label: 'About', hash: 'about' },
                { label: 'Projects', hash: 'projects' },
                { label: 'Research', hash: 'research' },
                { label: 'Experience', hash: 'experience' },
                { label: 'Contact', hash: 'contact' },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate('/', item.hash)}
                    className="text-[#080808] hover:text-[#315EFF] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5">
            <h3 className="font-mono text-xs text-[#858585]">Live Deployed Websites</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {liveWebsites.map((project) => (
                <li key={project.slug} className="flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/projects/${project.slug}`)}
                    className="text-left text-[#080808] hover:text-[#315EFF] transition-colors cursor-pointer"
                  >
                    {project.title}
                  </button>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#315EFF] hover:underline shrink-0"
                    >
                      <span>Visit</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#858585]">
          <p>© {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.</p>
          <p className="font-mono">{PROFILE.location}</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#080808] hover:text-[#315EFF] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Oversized Typographic Footer Finale */}
        <div className="pt-4 overflow-hidden select-none">
          <p
            aria-hidden="true"
            className="font-display font-extrabold tracking-[-0.045em] leading-[0.88] text-[#080808] text-[clamp(2.75rem,11.2vw,10.25rem)] whitespace-nowrap"
          >
            {PROFILE.fullName}
          </p>
        </div>
      </div>
    </footer>
  );
}
