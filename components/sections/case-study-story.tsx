import { Container } from "@/components/ui";
import { PanelLabel, pad } from "@/components/ui/display-type";
import { Reveal } from "@/components/motion/reveal";
import type { Project } from "@/lib/projects";

function StoryBlock({
  id,
  label,
  heading,
  paragraphs,
}: {
  id: string;
  label: string;
  heading: string;
  paragraphs: string[];
}) {
  return (
    <div className="grid gap-6 border-t border-border-strong pt-8 lg:grid-cols-12 lg:gap-8 lg:pt-10">
      <Reveal className="lg:col-span-4">
        <PanelLabel>{label}</PanelLabel>
        <h2
          id={id}
          className="mt-4 text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.03em] text-foreground sm:text-4xl"
        >
          {heading}
        </h2>
      </Reveal>
      <Reveal delay={0.08} className="space-y-5 lg:col-span-7 lg:col-start-6">
        {paragraphs.map((p) => (
          <p
            key={p.slice(0, 32)}
            className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {p}
          </p>
        ))}
      </Reveal>
    </div>
  );
}

/** The brief, what we built, and the key features of a case study. */
export function CaseStudyStory({ project }: { project: Project }) {
  return (
    <section
      aria-label={`About the ${project.title} project`}
      className="relative w-full bg-background py-20 sm:py-24 lg:py-28"
    >
      <Container className="space-y-16 lg:space-y-20">
        <StoryBlock
          id="brief-heading"
          label="The brief"
          heading={`What ${project.title} needed`}
          paragraphs={project.brief}
        />
        <StoryBlock
          id="solution-heading"
          label="The build"
          heading="What we built"
          paragraphs={project.solution}
        />

        <div className="border-t border-border-strong pt-8 lg:pt-10">
          <Reveal>
            <PanelLabel>Key features</PanelLabel>
            <h2 className="mt-4 max-w-3xl text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.03em] text-foreground sm:text-4xl">
              The details that do the work
            </h2>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {project.features.map((f, i) => (
              <li key={f.title} className="h-full">
                <Reveal delay={0.05 * i} className="h-full">
                  <article className="flex h-full flex-col rounded-card border border-border bg-card p-6 shadow-soft transition-colors duration-300 hover:border-accent/40">
                    <span
                      aria-hidden="true"
                      className="text-xs font-medium tabular-nums text-accent"
                    >
                      {pad(i + 1)}
                    </span>
                    <h3 className="mt-5 text-lg font-semibold leading-snug tracking-tight text-foreground">
                      {f.title}
                    </h3>
                    <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                      {f.description}
                    </p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
