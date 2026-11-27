import { Link } from 'react-router-dom';
import { ArrowUpRight, Folder } from 'lucide-react';
import type { Project } from '../types/portfolio';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const isDeployed = project.status === 'Deployed';

  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group relative flex flex-col justify-between rounded-xl border border-neutral-800/80 bg-neutral-900/40 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-neutral-600 hover:bg-neutral-900/80"
    >
      <div>
        {/* Folder Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-950 text-neutral-300 transition-colors group-hover:border-neutral-700 group-hover:text-white">
              <Folder className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-white group-hover:text-white">
                {project.title}
              </h3>
              <p className="font-mono text-xs text-neutral-500">
                /{project.repoName}
              </p>
            </div>
          </div>

          <span
            className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
              isDeployed
                ? 'border border-emerald-500/20 bg-emerald-500/10 text-emerald-400'
                : 'border border-amber-500/20 bg-amber-500/10 text-amber-400'
            }`}
          >
            {project.status}
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-neutral-400">
          {project.shortDescription}
        </p>
      </div>

      <div className="mt-6 border-t border-neutral-800/80 pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-neutral-800 bg-neutral-950/80 px-2 py-0.5 font-mono text-[11px] text-neutral-300"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="rounded-md px-1.5 py-0.5 font-mono text-[11px] text-neutral-500">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between text-xs font-medium text-neutral-400 transition-colors group-hover:text-white">
          <span className="font-mono">{project.period}</span>
          <span className="inline-flex items-center gap-1">
            Open Folder
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
