import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, ExternalLink } from "lucide-react";
import { additionalProjects, featuredProjects, type Project } from "@/data/projects";
import { GitHubIcon } from "@/components/icons/social-icons";
import { HpcBenchmarkVisual } from "@/components/projects/hpc-benchmark-visual";

function ProjectVisual({ project }: { project: Project }) {
  if (project.visualType === "hpc-benchmark") {
    return <HpcBenchmarkVisual />;
  }
  if (project.image) {
    return (
      <div className="flex h-full min-h-[260px] items-center justify-center bg-surface-elevated/60 p-4 sm:p-5">
        <div className="relative h-full min-h-[228px] w-full overflow-hidden rounded-xl border border-border bg-slate-950/90">
          <Image
            src={project.image}
            alt={`${project.title} interface preview`}
            fill
            sizes="(min-width: 1024px) 480px, 100vw"
            className="object-contain p-2"
          />
        </div>
      </div>
    );
  }
  return null;
}

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-border px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-[1100px]">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-brand">
            01 · Selected Work
          </p>
          <h2
            id="projects-heading"
            className="mt-2.5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            Engineering Projects
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Full-stack platforms, GPU-accelerated systems, and machine learning
            pipelines built with measurable outcomes.
          </p>
        </div>

        {/* Flagship & Featured Projects */}
        <div className="mt-12 space-y-8">
          {featuredProjects.map((project) => (
            <article
              key={project.slug}
              className="overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-accent-brand/35"
            >
              <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
                {/* Visual Panel */}
                <div className="min-h-[280px] border-b border-border lg:min-h-[360px] lg:border-b-0 lg:border-r">
                  <ProjectVisual project={project} />
                </div>

                {/* Details Panel */}
                <div className="flex flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-accent-brand">
                        {project.number}
                      </span>
                      <span className="text-muted-foreground">/</span>
                      <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                        {project.category}
                      </span>
                      {project.flagship && (
                        <span className="ml-auto rounded border border-accent-brand/30 bg-accent-brand-muted px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-accent-brand">
                          Flagship
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {project.summary}
                    </p>

                    {/* Up to 3 verified metrics */}
                    {project.metrics.length > 0 && (
                      <div className="mt-5 grid grid-cols-3 gap-3 rounded-xl border border-border bg-background/60 p-3">
                        {project.metrics.map((metric) => (
                          <div key={metric.label}>
                            <p className="font-mono text-xs font-semibold text-foreground sm:text-sm">
                              {metric.value}
                            </p>
                            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                              {metric.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Engineering highlights */}
                    <ul className="mt-5 space-y-2 text-sm leading-relaxed text-muted-foreground">
                      {project.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-brand"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Stack tags */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border bg-surface-elevated px-2.5 py-1 font-mono text-xs text-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Links */}
                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-border pt-5">
                    {project.hasCaseStudy && (
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-accent-brand px-4 py-2 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90"
                      >
                        <BookOpen className="size-4" aria-hidden="true" />
                        Case Study
                      </Link>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent-brand/50 hover:text-accent-brand"
                      >
                        <GitHubIcon className="size-4" />
                        GitHub
                      </a>
                    )}

                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent-brand/50 hover:text-accent-brand"
                      >
                        <ExternalLink className="size-4" aria-hidden="true" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Compact Additional Projects */}
        {additionalProjects.length > 0 && (
          <div className="mt-12">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Additional Projects
            </h3>
            <div className="mt-4 grid gap-4">
              {additionalProjects.map((project) => (
                <article
                  key={project.slug}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface p-5 sm:flex-row sm:items-center"
                >
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs text-accent-brand">
                        {project.number}
                      </span>
                      <h4 className="text-lg font-semibold text-foreground">
                        {project.title}
                      </h4>
                      <span className="font-mono text-xs text-muted-foreground">
                        · {project.category}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      {project.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-border bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent-brand/50 hover:text-accent-brand"
                      >
                        <GitHubIcon className="size-3.5" />
                        GitHub
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent-brand/50 hover:text-accent-brand"
                      >
                        Demo
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
