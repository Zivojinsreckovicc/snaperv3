import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { Container } from "@/components/ui";
import { PanelLabel, StrokeLast } from "@/components/ui/display-type";
import { Reveal } from "@/components/motion/reveal";
import { ProjectCard } from "@/components/sections/project-card";
import { CtaStrip } from "@/components/sections/cta-strip";
import { relatedProjects, type Project } from "@/lib/projects";

/**
 * Closes a case study: the services behind it (internal links to the service
 * pages) and up to three related projects.
 */
export function CaseStudyMore({ project }: { project: Project }) {
  const related = relatedProjects(project.slug, 3);

  return (
    <section
      aria-labelledby="more-work-heading"
      className="relative w-full bg-background pb-20 sm:pb-24 lg:pb-28"
    >
      <Container>
        <CtaStrip
          title={`Want a website like ${project.title}?`}
          secondary={{ label: "See pricing", href: "/pricing" }}
          className="mb-16 lg:mb-20"
        />

        {project.serviceLinks.length ? (
          <Reveal className="flex flex-col gap-5 rounded-card border border-border bg-card p-6 shadow-soft sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <PanelLabel as="h2">Services on this project</PanelLabel>
              <p className="mt-3 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
                Planning something similar? These are the services behind{" "}
                {project.title}.
              </p>
            </div>
            <ul className="flex flex-wrap gap-2.5">
              {project.serviceLinks.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="group inline-flex h-11 items-center gap-2 rounded-full border border-border-strong px-4 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                  >
                    {s.label}
                    <ArrowUpRight
                      weight="bold"
                      aria-hidden="true"
                      className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        ) : null}

        <div className="mt-20 border-t border-border-strong pt-8 lg:mt-24 lg:pt-10">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <h2
              id="more-work-heading"
              className="text-balance font-display text-[clamp(2rem,4vw,3.75rem)] font-semibold leading-[1] tracking-[-0.045em] text-foreground"
            >
              <StrokeLast text="More of our work" />
            </h2>
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 text-sm font-medium text-foreground underline-offset-4 hover:underline"
            >
              All case studies
              <ArrowUpRight
                weight="bold"
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </Reveal>

          <ul className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <li key={p.slug}>
                <Reveal delay={0.05 * i} className="h-full">
                  <ProjectCard
                    project={p}
                    pills={false}
                    sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 92vw"
                  />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
