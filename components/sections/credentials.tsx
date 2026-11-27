import { Award, Code2, GraduationCap } from "lucide-react";
import { site } from "@/data/site";

export function Credentials() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="border-b border-border px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-[1100px]">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-brand">
            04 · Background
          </p>
          <h2
            id="credentials-heading"
            className="mt-2.5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            Education, Certifications &amp; Competitive Programming
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Education */}
          <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
            <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em] text-accent-brand">
              <GraduationCap className="size-4" aria-hidden="true" />
              <span>Education</span>
            </div>

            <div className="mt-6 space-y-6">
              {site.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="border-l-2 border-border pl-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold text-foreground">
                      {edu.degree}
                    </h3>
                    <span className="font-mono text-xs text-muted-foreground">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-foreground/90">
                    {edu.institution} · {edu.location}
                  </p>
                  {edu.grade && (
                    <p className="mt-1 font-mono text-xs text-accent-brand">
                      {edu.grade}
                    </p>
                  )}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="rounded border border-border bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications & Competitive Programming */}
          <div className="flex flex-col gap-6">
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em] text-accent-brand">
                <Award className="size-4" aria-hidden="true" />
                <span>Certifications</span>
              </div>

              <ul className="mt-5 space-y-3.5">
                {site.certifications.map((cert) => (
                  <li
                    key={cert.title}
                    className="flex items-start justify-between gap-4 border-b border-border pb-3 last:border-b-0 last:pb-0"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {cert.title}
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                        {cert.issuer}
                      </p>
                    </div>
                    {cert.year && (
                      <span className="shrink-0 rounded border border-border bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                        {cert.year}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em] text-accent-brand">
                <Code2 className="size-4" aria-hidden="true" />
                <span>Competitive Programming &amp; DSA</span>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {site.competitiveProgramming.map((stat) => (
                  <div
                    key={stat.platform}
                    className="rounded-xl border border-border bg-background/60 p-4"
                  >
                    <p className="font-mono text-lg font-semibold text-foreground">
                      {stat.metric}
                    </p>
                    <p className="mt-1 text-sm font-medium text-accent-brand">
                      {stat.platform}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {stat.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
