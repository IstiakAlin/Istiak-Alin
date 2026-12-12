import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { ProjectItem } from '../data/projects';
import { SafeImage } from './SafeImage';

interface ProjectCardProps {
  project: ProjectItem;
  onOpen: (slug: string) => void;
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <article className="group flex flex-col">
      <button
        type="button"
        onClick={() => onOpen(project.slug)}
        className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315EFF]"
      >
        <div className="w-full aspect-[4/3] bg-[#F2F2F2] border border-[#E6E6E6] overflow-hidden">
          <SafeImage
            src={project.image}
            alt={project.imageAlt}
            title={project.title}
            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </div>
      </button>

      <div className="mt-4 pt-1 flex items-baseline justify-between gap-4">
        <h3 className="font-display font-semibold text-[#080808] text-lg sm:text-xl tracking-[-0.015em]">
          <button
            type="button"
            onClick={() => onOpen(project.slug)}
            className="text-left hover:text-[#315EFF] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315EFF]"
          >
            {project.title}
          </button>
        </h3>
        <span className="font-mono text-[11px] sm:text-xs text-[#858585] shrink-0 text-right">
          {project.category}
        </span>
      </div>

      <p className="mt-2.5 text-sm sm:text-[15px] text-[#222222] leading-[1.6]">
        {project.shortDescription}
      </p>

      <p className="mt-3 font-mono text-xs text-[#858585]">
        {project.technologies.join(' · ')}
      </p>

      <div className="mt-4 pt-3 border-t border-[#E6E6E6] flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onOpen(project.slug)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#080808] hover:text-[#315EFF] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315EFF]"
        >
          <span>Case Study</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#315EFF] hover:underline whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Live Website</span>
            </a>
          )}

          {project.publicationUrl && (
            <a
              href={project.publicationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono text-[#315EFF] hover:underline whitespace-nowrap"
            >
              <span>IEEE Paper</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono text-[#080808] hover:text-[#315EFF] whitespace-nowrap"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
