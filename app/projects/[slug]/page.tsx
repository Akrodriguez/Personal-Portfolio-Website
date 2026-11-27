import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { featuredProjects, getProjectBySlug } from "@/data/projects";
import { site } from "@/data/site";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { GitHubIcon } from "@/components/icons/social-icons";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return featuredProjects
    .filter((p) => p.hasCaseStudy && p.caseStudy)
    .map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
    openGraph: {
      title: `${project.title} — Case Study | ${site.name}`,
      description: project.summary,
      type: "article",
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project || !project.hasCaseStudy || !project.caseStudy) {
    notFound();
  }

  const cs = project.caseStudy;

  return (
    <>
      <Navbar />
      <main className="flex-1 px-4 py-12 sm:px-6 sm:py-16">
        <article className="mx-auto max-w-[1100px]">
          <Link
            href="/#projects"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-accent-brand"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to Projects
          </Link>

          <header className="mt-6 border-b border-border pb-8">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
              <span className="font-semibold text-accent-brand">
                {project.number}
              </span>
              <span className="text-muted-foreground">/</span>
              <span className="uppercase tracking-wider text-muted-foreground">
                {project.category}
              </span>
            </div>

            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {project.title}
            </h1>

            <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {project.summary}
            </p>

            {/* Links */}
            {(project.githubUrl || project.demoUrl) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent-brand/50 hover:text-accent-brand"
                  >
                    <GitHubIcon className="size-4" />
                    GitHub Repository
                  </a>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-accent-brand px-4 py-2 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90"
                  >
                    <ExternalLink className="size-4" aria-hidden="true" />
                    Live Demo
                  </a>
                )}
              </div>
            )}

            {/* Metrics */}
            {project.metrics.length > 0 && (
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-border bg-surface p-4"
                  >
                    <p className="font-mono text-xl font-semibold text-foreground sm:text-2xl">
                      {metric.value}
                    </p>
                    <p className="mt-1 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </header>

          {/* Visual */}
          {project.image && (
            <div className="my-10 overflow-hidden rounded-2xl border border-border bg-surface p-3 sm:p-4">
              <div className="relative h-[300px] w-full overflow-hidden rounded-xl border border-border bg-slate-950/90 sm:h-[460px]">
                <Image
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  fill
                  priority
                  sizes="(min-width: 1100px) 1100px, 100vw"
                  className="object-contain p-2"
                />
              </div>
            </div>
          )}

          {/* Case Study Sections */}
          <div className="grid gap-10 lg:grid-cols-[1fr_280px]">
            <div className="space-y-10">
              <section aria-labelledby="problem-heading">
                <h2
                  id="problem-heading"
                  className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent-brand"
                >
                  01 · Problem
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {cs.problem}
                </p>
              </section>

              <section aria-labelledby="architecture-heading">
                <h2
                  id="architecture-heading"
                  className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent-brand"
                >
                  02 · Architecture
                </h2>
                <ul className="mt-4 space-y-3">
                  {cs.architecture.map((layer) => (
                    <li
                      key={layer}
                      className="rounded-xl border border-border bg-surface p-4 text-sm leading-relaxed text-muted-foreground"
                    >
                      {layer}
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="decisions-heading">
                <h2
                  id="decisions-heading"
                  className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent-brand"
                >
                  03 · Technology Decisions
                </h2>
                <div className="mt-4 space-y-4">
                  {cs.techDecisions.map((item) => (
                    <div
                      key={item.choice}
                      className="rounded-xl border border-border bg-surface p-5"
                    >
                      <h3 className="text-base font-semibold text-foreground">
                        {item.choice}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.rationale}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section aria-labelledby="challenges-heading">
                <h2
                  id="challenges-heading"
                  className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent-brand"
                >
                  04 · Engineering Challenges &amp; Solutions
                </h2>
                <div className="mt-4 space-y-4">
                  {cs.challenges.map((item) => (
                    <div
                      key={item.challenge}
                      className="rounded-xl border border-border bg-surface p-5"
                    >
                      <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                        Challenge
                      </p>
                      <p className="mt-1 text-sm font-medium text-foreground">
                        {item.challenge}
                      </p>
                      <p className="mt-3 font-mono text-xs uppercase tracking-wider text-accent-brand">
                        Solution
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {item.solution}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section aria-labelledby="results-heading">
                <h2
                  id="results-heading"
                  className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent-brand"
                >
                  05 · Verified Results
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {cs.results.map((result) => (
                    <li
                      key={result}
                      className="flex gap-3 text-sm leading-relaxed text-muted-foreground sm:text-base"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-brand"
                      />
                      <span>{result}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Sidebar: Stack */}
            <aside className="h-fit rounded-2xl border border-border bg-surface p-5 lg:sticky lg:top-24">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Tech Stack
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border bg-surface-elevated px-2.5 py-1 font-mono text-xs text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </aside>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
