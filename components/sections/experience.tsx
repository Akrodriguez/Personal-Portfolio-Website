import { Calendar, MapPin } from "lucide-react";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-border px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-[1100px]">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-brand">
            02 · Experience
          </p>
          <h2
            id="experience-heading"
            className="mt-2.5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            Engineering &amp; Research Internships
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Hands-on experience in GPU-accelerated computing, parallel
            preprocessing, and applied machine learning workflows.
          </p>
        </div>

        <div className="relative mt-12 space-y-8 border-l border-border pl-6 sm:pl-8">
          {experience.map((item) => (
            <article
              key={`${item.company}-${item.role}`}
              className="relative rounded-2xl border border-border bg-surface p-6 sm:p-8"
            >
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-8 size-3 rounded-full border-2 border-accent-brand bg-background sm:-left-[39px]"
              />

              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-accent-brand sm:text-base">
                    {item.company}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 font-mono text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1">
                    <MapPin className="size-3.5 text-accent-brand" aria-hidden="true" />
                    {item.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1">
                    <Calendar className="size-3.5 text-accent-brand" aria-hidden="true" />
                    {item.duration}
                  </span>
                </div>
              </div>

              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {item.description}
              </p>

              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                {item.achievements.map((achievement) => (
                  <li key={achievement} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-brand"
                    />
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border bg-surface-elevated px-2.5 py-1 font-mono text-xs text-foreground"
                  >
                    {tech}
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
