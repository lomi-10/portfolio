import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../types/portfolio';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const isDeployed = project.status === 'Deployed';

  return (
    <article className="flex flex-col justify-between rounded-xl border border-neutral-800/80 bg-neutral-900/40 p-6 transition-colors hover:border-neutral-700">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-semibold text-white">
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-neutral-400">
              {project.role} · {project.period}
            </p>
          </div>

          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
              isDeployed
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
            }`}
          >
            {project.status}
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-neutral-300">
          {project.summary}
        </p>

        <ul className="mt-4 space-y-2 text-sm text-neutral-400">
          {project.highlights.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-600" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 border-t border-neutral-800/80 pt-4">
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-neutral-800/80 px-2.5 py-1 text-xs text-neutral-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-4 text-sm">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-neutral-200 transition-colors hover:text-white"
          >
            Source Code
            <ArrowUpRight className="h-4 w-4 text-neutral-400" />
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-neutral-200 transition-colors hover:text-white"
            >
              Live Site
              <ArrowUpRight className="h-4 w-4 text-neutral-400" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
