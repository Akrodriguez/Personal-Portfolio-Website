import { site } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/social-icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-[1100px] flex-col gap-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-xs">
          © {year} {site.name} · {site.headline}
        </p>

        <div className="flex items-center gap-4">
          <a
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium transition-colors hover:text-foreground"
          >
            <GitHubIcon className="size-4" />
            GitHub
          </a>

          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium transition-colors hover:text-foreground"
          >
            <LinkedInIcon className="size-4" />
            LinkedIn
          </a>

          <a
            href={`mailto:${site.links.email}`}
            className="inline-flex min-h-[44px] items-center text-xs font-medium transition-colors hover:text-foreground"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
