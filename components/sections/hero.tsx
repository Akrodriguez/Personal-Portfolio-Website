import { ArrowDownRight, Download, Mail } from "lucide-react";
import { site } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/social-icons";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-border px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-[1100px]">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-accent-brand/30 bg-accent-brand-muted px-3.5 py-1.5 font-mono text-xs text-accent-brand">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-accent-brand"
          />
          <span>{site.availability.status}</span>
        </div>

        <h1
          id="hero-heading"
          className="mt-6 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
        >
          {site.name}
        </h1>

        <p className="mt-4 font-mono text-sm font-medium tracking-wide text-accent-brand sm:text-base">
          {site.roleTitle}
        </p>

        <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground sm:text-sm">
          {site.headline}
        </p>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {site.positioning}
        </p>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {site.availability.detail}
        </p>

        {/* Primary CTAs + Social Links */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={site.links.resume}
            download
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-accent-brand px-5 py-2.5 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90"
          >
            <Download className="size-4" aria-hidden="true" />
            Download Resume
          </a>

          <a
            href="#projects"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent-brand/50 hover:text-accent-brand"
          >
            View Projects
            <ArrowDownRight className="size-4" aria-hidden="true" />
          </a>

          <div className="flex flex-wrap items-center gap-2 sm:ml-2">
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-surface px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-accent-brand/40 hover:text-foreground"
            >
              <GitHubIcon className="size-4" />
              <span>GitHub</span>
            </a>

            <a
              href={site.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-surface px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-accent-brand/40 hover:text-foreground"
            >
              <LinkedInIcon className="size-4" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${site.links.email}`}
              aria-label="Send email to Ansh Kumar"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-surface px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-accent-brand/40 hover:text-foreground"
            >
              <Mail className="size-4" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
