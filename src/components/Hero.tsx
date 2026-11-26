import { ArrowUpRight, Mail, FileText, MapPin } from 'lucide-react';
import { profile } from '../data/profile';

export function Hero() {
  return (
    <section className="mx-auto max-w-4xl px-6 pt-20 pb-16">
      <div className="inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/60 px-3 py-1 text-xs text-neutral-300">
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
        {profile.availability}
      </div>

      <h1 className="mt-6 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {profile.name}
      </h1>

      <p className="mt-2 text-lg text-neutral-400">{profile.role}</p>

      <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-neutral-500">
        <MapPin className="h-4 w-4" />
        {profile.location}
      </p>

      <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-300">
        {profile.summary}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 rounded-lg bg-neutral-100 px-4 py-2 text-sm font-medium text-neutral-950 transition-colors hover:bg-white"
        >
          <Mail className="h-4 w-4" />
          Email Me
        </a>

        <a
          href={profile.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-2 text-sm font-medium text-neutral-200 transition-colors hover:border-neutral-700 hover:bg-neutral-800"
        >
          GitHub
          <ArrowUpRight className="h-4 w-4 text-neutral-400" />
        </a>

        <a
          href={profile.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-2 text-sm font-medium text-neutral-200 transition-colors hover:border-neutral-700 hover:bg-neutral-800"
        >
          LinkedIn
          <ArrowUpRight className="h-4 w-4 text-neutral-400" />
        </a>

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-2 text-sm font-medium text-neutral-200 transition-colors hover:border-neutral-700 hover:bg-neutral-800"
        >
          <FileText className="h-4 w-4 text-neutral-400" />
          Resume
        </a>

      </div>
    </section>
  );
}
