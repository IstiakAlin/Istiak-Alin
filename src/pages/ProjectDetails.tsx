import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { SafeImage } from '../components/SafeImage';

interface ProjectDetailsProps {
  slug: string;
  onNavigate: (to: string, hash?: string) => void;
}

export function ProjectDetails({ slug, onNavigate }: ProjectDetailsProps) {
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : null;

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — Istiak Ahmed Alin`;
    } else {
      document.title = 'Project Not Found — Istiak Ahmed Alin';
    }
    return () => {
      document.title = 'Istiak Ahmed Alin — Software Engineer, AI & ML, IEEE Researcher';
    };
  }, [project]);

  if (!project) {
    return (
      <main className="py-24 px-5 sm:px-8 lg:px-12 max-w-[1440px] mx-auto">
        <h1 className="font-display font-bold text-3xl text-[#080808]">Project not found</h1>
        <p className="mt-3 text-base text-[#858585]">
          The requested project case study does not exist.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/', 'projects')}
          className="mt-6 inline-flex items-center gap-2 bg-[#080808] text-white text-sm font-medium px-5 py-2.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </button>
      </main>
    );
  }

  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <main className="py-12 lg:py-20 bg-white">
      <article className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <button
          type="button"
          onClick={() => onNavigate('/', 'projects')}
          className="inline-flex items-center gap-2 font-mono text-xs text-[#858585] hover:text-[#080808] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Selected Projects</span>
        </button>

        <header className="mt-8 pb-10 border-b border-[#E6E6E6]">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#858585]">
            <span className="text-[#315EFF]">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
          </div>

          <h1 className="mt-4 font-display font-bold text-[#080808] text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.04] tracking-[-0.03em] text-balance max-w-4xl">
            {project.title}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#222222] leading-[1.65] max-w-3xl">
            {project.shortDescription}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#080808] text-white text-sm font-medium px-5 py-2.5 hover:bg-[#315EFF] transition-colors"
              >
                <span>Visit Live Website</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            {project.publicationUrl && (
              <a
                href={project.publicationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#080808] text-white text-sm font-medium px-5 py-2.5 hover:bg-[#315EFF] transition-colors"
              >
                <span>Read IEEE Publication</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#E6E6E6] hover:border-[#080808] text-[#080808] text-sm font-medium px-5 py-2.5 transition-colors"
              >
                <span>GitHub Repository</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            {!project.githubUrl && !project.liveUrl && !project.publicationUrl && (
              <span className="font-mono text-xs text-[#858585]">
                Source repository &amp; walkthrough available upon request
              </span>
            )}
          </div>
        </header>

        <div className="mt-10 bg-[#F2F2F2] aspect-[16/9] max-h-[640px] overflow-hidden border border-[#E6E6E6]">
          <SafeImage
            src={project.image}
            alt={project.imageAlt}
            title={project.title}
            loading="eager"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4 space-y-8">
            <div className="pt-4 border-t border-[#E6E6E6]">
              <h2 className="font-mono text-xs text-[#858585]">Technologies &amp; Tools</h2>
              <ul className="mt-3 space-y-1.5 text-sm font-medium text-[#080808]">
                {project.technologies.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#E6E6E6]">
              <h2 className="font-mono text-xs text-[#858585]">Core Objectives</h2>
              <ul className="mt-3 space-y-2.5 text-sm text-[#222222] leading-[1.6]">
                {project.objectives.map((obj, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="font-mono text-xs text-[#315EFF] tabular-nums pt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-12">
            <section>
              <h2 className="font-display font-bold text-2xl text-[#080808]">Overview</h2>
              <p className="mt-3 text-[15px] sm:text-base text-[#222222] leading-[1.7] max-w-[68ch]">
                {project.overview}
              </p>
            </section>

            <section className="pt-8 border-t border-[#E6E6E6]">
              <h2 className="font-display font-bold text-2xl text-[#080808]">Problem Statement</h2>
              <p className="mt-3 text-[15px] sm:text-base text-[#222222] leading-[1.7] max-w-[68ch]">
                {project.problemStatement}
              </p>
            </section>

            <section className="pt-8 border-t border-[#E6E6E6]">
              <h2 className="font-display font-bold text-2xl text-[#080808]">Proposed Solution &amp; Architecture</h2>
              <p className="mt-3 text-[15px] sm:text-base text-[#222222] leading-[1.7] max-w-[68ch]">
                {project.proposedSolution}
              </p>
              <ul className="mt-5 space-y-3 text-sm sm:text-[15px] text-[#222222]">
                {project.systemArchitecture.map((layer, idx) => (
                  <li key={idx} className="p-4 bg-[#F2F2F2] border border-[#E6E6E6]">
                    {layer}
                  </li>
                ))}
              </ul>
            </section>

            <section className="pt-8 border-t border-[#E6E6E6]">
              <h2 className="font-display font-bold text-2xl text-[#080808]">Development Process</h2>
              <ul className="mt-4 space-y-2.5 text-[15px] text-[#222222] leading-[1.65]">
                {project.developmentProcess.map((step, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="font-mono text-xs text-[#858585] tabular-nums pt-1">
                      0{idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="pt-8 border-t border-[#E6E6E6]">
              <h2 className="font-display font-bold text-2xl text-[#080808]">Challenges &amp; Engineering Solutions</h2>
              <div className="mt-4 space-y-4">
                {project.challengesAndSolutions.map((item, idx) => (
                  <div key={idx} className="p-5 border border-[#E6E6E6]">
                    <p className="font-semibold text-sm text-[#080808]">
                      Challenge: {item.challenge}
                    </p>
                    <p className="mt-2 text-sm text-[#222222] leading-[1.6]">
                      Solution: {item.solution}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="pt-8 border-t border-[#E6E6E6]">
              <h2 className="font-display font-bold text-2xl text-[#080808]">Outcomes</h2>
              <ul className="mt-4 space-y-2.5 text-[15px] text-[#222222] leading-[1.65]">
                {project.outcomes.map((outcome, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="font-mono text-xs text-[#315EFF] pt-1">—</span>
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        {/* Next Project Navigation */}
        <div className="mt-20 pt-10 border-t border-[#E6E6E6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="font-mono text-xs text-[#858585]">Next Project</span>
          <button
            type="button"
            onClick={() => onNavigate(`/projects/${nextProject.slug}`)}
            className="inline-flex items-center gap-2 font-display font-bold text-2xl sm:text-3xl text-[#080808] hover:text-[#315EFF] transition-colors cursor-pointer"
          >
            <span>{nextProject.title}</span>
            <ArrowUpRight className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>
      </article>
    </main>
  );
}
