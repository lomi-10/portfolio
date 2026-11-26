import { skillGroups } from '../data/profile';

export function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-4xl scroll-mt-20 border-t border-neutral-900 px-6 py-16"
    >
      <h2 className="text-xl font-semibold tracking-tight text-white">
        Technical Skills
      </h2>
      <p className="mt-1 text-sm text-neutral-400">
        Tools and technologies I use across web, mobile, and backend development.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="rounded-xl border border-neutral-800/80 bg-neutral-900/40 p-5"
          >
            <h3 className="text-sm font-medium text-neutral-200">
              {group.category}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md bg-neutral-800/80 px-2.5 py-1 text-xs text-neutral-300"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
