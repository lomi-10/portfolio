import { projects } from '../data/projects/';
import { ProjectCard } from './ProjectCard';

export function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-4xl scroll-mt-20 px-6 py-16 border-t border-neutral-900"
    >
      <h2 className="text-xl font-semibold tracking-tight text-white">
        Projects
      </h2>
      <p className="mt-1 text-sm text-neutral-400">
        Selected web and mobile applications I have built.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
