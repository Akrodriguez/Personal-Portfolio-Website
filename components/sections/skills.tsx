import { skillGroups } from "@/data/skills";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-border px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-[1100px]">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-brand">
            03 · Technical Stack
          </p>
          <h2
            id="skills-heading"
            className="mt-2.5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            Skills &amp; Technologies
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Tools and technologies used across production full-stack apps,
            CUDA/OpenMP pipelines, and machine learning projects.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <article
              key={group.category}
              className="rounded-2xl border border-border bg-surface p-5 sm:p-6"
            >
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
                {group.category}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-border bg-surface-elevated px-2.5 py-1 font-mono text-xs text-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
