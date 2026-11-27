import { Download, Mail } from "lucide-react";
import { site } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/social-icons";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-[1100px] rounded-2xl border border-border bg-surface p-6 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-brand">
              05 · Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-2.5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              Let&apos;s build something reliable.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              {site.availability.detail}
            </p>
            <p className="mt-3 font-mono text-xs text-muted-foreground">
              Email: {site.links.email}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <a
              href={`mailto:${site.links.email}`}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-accent-brand px-5 py-3 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90"
            >
              <Mail className="size-4" aria-hidden="true" />
              Email Me
            </a>

            <a
              href={site.links.resume}
              download
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg border border-border bg-background px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent-brand/50 hover:text-accent-brand"
            >
              <Download className="size-4" aria-hidden="true" />
              Download Resume (PDF)
            </a>

            <div className="grid grid-cols-2 gap-3 sm:col-span-2 lg:col-span-1">
              <a
                href={site.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent-brand/50 hover:text-accent-brand"
              >
                <GitHubIcon className="size-4" />
                GitHub
              </a>

              <a
                href={site.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent-brand/50 hover:text-accent-brand"
              >
                <LinkedInIcon className="size-4" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
