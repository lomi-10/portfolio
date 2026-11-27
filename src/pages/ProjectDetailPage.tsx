import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Folder, Image, Layers, Play } from 'lucide-react';
import { getProjectBySlug } from '../data/projects';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h1 className="text-2xl font-semibold text-white">Project not found</h1>
        <p className="mt-2 text-sm text-neutral-400">
          The folder you are looking for does not exist.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-neutral-100 px-4 py-2 text-sm font-medium text-neutral-950 hover:bg-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>
      </section>
    );
  }

  const isDeployed = project.status === 'Deployed';

  return (
    <article className="mx-auto max-w-4xl px-6 py-12">
      {/* Breadcrumb Back Navigation */}
      <Link
        to="/#projects"
        className="inline-flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Projects
      </Link>

      {/* 1. INTRODUCTION HEADER */}
      <header className="mt-8 border-b border-neutral-800/80 pb-8">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900 text-neutral-200">
            <Folder className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {project.title}
              </h1>
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-medium ${
                  isDeployed
                    ? 'border border-emerald-500/20 bg-emerald-500/10 text-emerald-400'
                    : 'border border-amber-500/20 bg-amber-500/10 text-amber-400'
                }`}
              >
                {project.status}
              </span>
            </div>
            <p className="mt-1 font-mono text-xs text-neutral-400">
              /{project.repoName} · {project.role} · {project.period}
            </p>
          </div>
        </div>

        <p className="mt-6 text-base leading-relaxed text-neutral-300">
          {project.introduction}
        </p>

        {/* Action Links */}
        <div className="mt-6 flex flex-wrap gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-100 px-4 py-2 text-sm font-medium text-neutral-950 transition-colors hover:bg-white"
            >
              Live Site
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-2 text-sm font-medium text-neutral-200 transition-colors hover:border-neutral-700 hover:bg-neutral-800"
          >
            GitHub Repository
            <ArrowUpRight className="h-4 w-4 text-neutral-400" />
          </a>
        </div>
      </header>

      {/* ARCHITECTURE & KEY HIGHLIGHTS */}
      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-neutral-800/80 bg-neutral-900/40 p-6">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-white">
            <Layers className="h-4 w-4 text-neutral-400" />
            System Architecture
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            {project.architecture.map((item) => (
              <div key={item.label} className="border-b border-neutral-800/60 pb-2.5 last:border-0 last:pb-0">
                <dt className="font-mono text-xs text-neutral-400">{item.label}</dt>
                <dd className="mt-0.5 text-neutral-200">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-xl border border-neutral-800/80 bg-neutral-900/40 p-6">
          <h2 className="text-sm font-semibold text-white">Key Highlights</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-neutral-300">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2. VIDEO ADVERTISEMENT */}
      {project.videoUrl && (
        <section className="mt-12">
          <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-white">
            <Play className="h-4 w-4 text-neutral-400" />
            Video Advertisement
          </h2>
          <p className="mt-1 text-sm text-neutral-400">
            Short promotional overview and feature walkthrough.
          </p>

          <div className="mt-4 overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900">
            <video
              src={project.videoUrl}
              controls
              playsInline
              preload="metadata"
              className="aspect-video w-full bg-black"
            >
              Your browser does not support video playback.
            </video>
          </div>
        </section>
      )}

      {/* 3. SYSTEM PREVIEW */}
      <section className="mt-12">
        <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-white">
          <Image className="h-4 w-4 text-neutral-400" />
          System Preview
        </h2>
        <p className="mt-1 text-sm text-neutral-400">
          Interface screenshots across web and mobile views.
        </p>

        {project.previews.length > 0 ? (
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            {project.previews.map((preview) => (
              <figure
                key={preview.title}
                className="overflow-hidden rounded-xl border border-neutral-800/80 bg-neutral-900/40"
              >
                <div className="aspect-video overflow-hidden bg-neutral-950">
                  <img
                    src={preview.imageUrl}
                    alt={preview.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-medium text-white">{preview.title}</h3>
                    <span className="rounded bg-neutral-800 px-2 py-0.5 font-mono text-[11px] text-neutral-300">
                      {preview.platform}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                    {preview.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="mt-4 rounded-xl border border-dashed border-neutral-800 p-8 text-center text-sm text-neutral-500">
            System screenshots coming soon.
          </div>
        )}
      </section>

      {/* Tech Stack Footer */}
      <section className="mt-12 border-t border-neutral-800/80 pt-8">
        <h2 className="text-sm font-semibold text-white">Technologies Used</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-neutral-800 bg-neutral-900 px-2.5 py-1 font-mono text-xs text-neutral-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>
    </article>
  );
}
