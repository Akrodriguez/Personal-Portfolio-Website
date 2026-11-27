import { BrainCircuit, Code2, Server } from "lucide-react";

const explorationAreas = [
  {
    number: "01",
    title: "Software Engineering",
    description:
      "Building full-stack applications, interactive interfaces, backend services and database-driven products.",
    technologies: ["React", "Node.js", "TypeScript", "PostgreSQL"],
    icon: Code2,
  },
  {
    number: "02",
    title: "AI & Intelligent Systems",
    description:
      "Exploring machine learning, computer vision, LLM integrations and AI-powered applications.",
    technologies: ["Python", "PyTorch", "Gemini", "MediaPipe"],
    icon: BrainCircuit,
  },
  {
    number: "03",
    title: "Backend & Systems Engineering",
    description:
      "Exploring API design, database architecture, application performance and reliable backend systems.",
    technologies: ["Express.js", "MongoDB", "PostgreSQL", "Docker", "Redis"],
    icon: Server,
  },
];

export function AreasOfExploration() {
  return (
    <section
      id="exploration"
      aria-labelledby="exploration-heading"
      className="border-b border-border bg-surface/40 px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="mx-auto max-w-[1100px]">
        <div className="max-w-2xl">
          <h2
            id="exploration-heading"
            className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
          >
            Areas of Exploration
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
            The technologies, systems and ideas I enjoy exploring and building with.
          </p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {explorationAreas.map((area) => {
            const Icon = area.icon;

            return (
              <article
                key={area.number}
                className="group flex flex-col justify-between rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent-brand/40 sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-medium tracking-wider text-accent-brand">
                      {area.number}
                    </span>
                    <div className="flex size-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors group-hover:border-accent-brand/35 group-hover:text-accent-brand">
                      <Icon className="size-4" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                    {area.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {area.description}
                  </p>
                </div>

                <p className="mt-5 border-t border-border pt-3.5 font-mono text-xs text-muted-foreground">
                  {area.technologies.join(" · ")}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
