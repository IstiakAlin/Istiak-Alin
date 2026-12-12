import { useState } from 'react';
import { PROJECTS, ProjectKind } from '../data/projects';
import { ProjectCard } from './ProjectCard';

interface ProjectsProps {
  onOpenProject: (slug: string) => void;
}

type FilterOption = 'all' | ProjectKind;

export function Projects({ onOpenProject }: ProjectsProps) {
  const [filter, setFilter] = useState<FilterOption>('all');

  const filteredProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.kind === filter);

  const liveCount = PROJECTS.filter((p) => p.kind === 'website').length;
  const aiCount = PROJECTS.filter((p) => p.kind === 'ai-systems').length;

  return (
    <section id="projects" className="py-20 lg:py-28 border-t border-[#E6E6E6] bg-white">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display font-bold text-[#080808] text-[clamp(2.25rem,4.8vw,4rem)] leading-[1.05] tracking-[-0.03em] text-balance">
            Selected Projects
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#858585] leading-[1.65]">
            Live deployed websites, full-stack systems, and IEEE-published computer vision and pattern recognition projects from GitHub.
          </p>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-8 inline-flex items-center gap-1 p-1 bg-[#F2F2F2] border border-[#E6E6E6]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'all'
                  ? 'bg-[#080808] text-white'
                  : 'text-[#858585] hover:text-[#080808]'
              }`}
            >
              All Work ({PROJECTS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'website'}
              onClick={() => setFilter('website')}
              className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'website'
                  ? 'bg-[#080808] text-white'
                  : 'text-[#858585] hover:text-[#080808]'
              }`}
            >
              Live Websites ({liveCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'ai-systems'}
              onClick={() => setFilter('ai-systems')}
              className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'ai-systems'
                  ? 'bg-[#080808] text-white'
                  : 'text-[#858585] hover:text-[#080808]'
              }`}
            >
              AI &amp; Systems ({aiCount})
            </button>
          </div>
        </div>

        <div className="mt-14 lg:mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-12 gap-y-14 lg:gap-y-16">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} onOpen={onOpenProject} />
          ))}
        </div>
      </div>
    </section>
  );
}
