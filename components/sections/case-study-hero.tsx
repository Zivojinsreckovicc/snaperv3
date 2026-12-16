import Link from "next/link";
import { ArrowUpRight, CaretRight } from "@phosphor-icons/react/ssr";
import { Enter } from "@/components/motion/enter";
import { Container } from "@/components/ui";
import { BrowserFrame } from "@/components/ui/browser-frame";
import { CtaLink } from "@/components/ui/cta-link";
import { AwwwardsMark } from "@/components/ui/awwwards-mark";
import { PanelLabel } from "@/components/ui/display-type";
import { contactCta } from "@/lib/site";
import type { Project } from "@/lib/projects";

/** Case-study hero: breadcrumb, H1, intro, CTAs, project facts and cover. */
export function CaseStudyHero({ project }: { project: Project }) {
  const facts = [
    { label: "Industry", value: project.industry },
    { label: "Location", value: project.location },
    { label: "Year", value: String(project.year) },
    { label: "Delivered", value: project.services.join(", ") },
    ...(project.stack.length
      ? [{ label: "Platform", value: project.stack.join(", ") }]
      : []),
    { label: "Languages", value: project.languages.join(", ") },
  ];

  return (
    <section className="relative overflow-x-clip bg-background pt-28 sm:pt-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[70vh] bg-radial-glow opacity-80"
      />

      <Container className="relative">
        <Enter
          as="nav"
          aria-label="Breadcrumb"
          y={12}
          duration={0.6}
          className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground"
        >
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <CaretRight weight="bold" className="h-3.5 w-3.5 opacity-60" />
          <Link href="/work" className="transition-colors hover:text-foreground">
            Work
          </Link>
          <CaretRight weight="bold" className="h-3.5 w-3.5 opacity-60" />
          <span className="text-foreground" aria-current="page">
            {project.title}
          </span>
        </Enter>

        <div className="pt-12 lg:pt-16">
          <Enter y={12} duration={0.6} delay={0.05}>
            <PanelLabel>Case study · {project.category}</PanelLabel>
          </Enter>
          <Enter
            as="h1"
            y={36}
            duration={0.9}
            delay={0.1}
            className="mt-6 max-w-5xl text-balance font-display text-[clamp(2.25rem,5vw,4.75rem)] font-semibold leading-[1] tracking-[-0.045em] text-foreground"
          >
            {project.headline}
          </Enter>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-7">
              <Enter y={16} duration={0.8} delay={0.2}>
                <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground lg:text-xl">
                  {project.intro}
                </p>
              </Enter>
              <Enter
                y={16}
                duration={0.8}
                delay={0.28}
                className="mt-9 flex flex-wrap items-center gap-3"
              >
                <CtaLink href={`https://${project.url}`} openInNewTab>
                  Visit {project.url}
                </CtaLink>
                <CtaLink href={contactCta.href} variant="outline">
                  {contactCta.label}
                </CtaLink>
              </Enter>
            </div>

            {project.award ? (
              <Enter
                y={16}
                duration={0.8}
                delay={0.34}
                className="lg:col-span-5 lg:justify-self-end"
              >
                <a
                  href={project.award.href}
                  target="_blank"
                  rel="noopener"
                  className="group flex items-center gap-4 rounded-card border border-border bg-card/70 p-4 pr-5 backdrop-blur-sm transition-colors hover:border-accent/50"
                >
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-foreground text-background">
                    <AwwwardsMark className="h-auto w-7" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-foreground">
                      {project.award.name}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      See it on Awwwards
                      <span className="sr-only"> (opens in a new tab)</span>
                    </span>
                  </span>
                  <ArrowUpRight
                    weight="bold"
                    aria-hidden="true"
                    className="ml-auto h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </Enter>
            ) : null}
          </div>
        </div>

        <Enter
          as="dl"
          y={16}
          duration={0.8}
          delay={0.36}
          className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-border-strong pt-7 md:grid-cols-3 lg:grid-cols-6"
        >
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                {f.label}
              </dt>
              <dd className="mt-2 text-sm font-medium leading-snug text-foreground">
                {f.value}
              </dd>
            </div>
          ))}
        </Enter>

        <Enter y={28} duration={1} delay={0.42} className="mt-12 sm:mt-14">
          <BrowserFrame
            src={project.cover.src}
            alt={project.cover.alt}
            url={project.url}
            priority
            aspect="aspect-[16/10]"
            sizes="(min-width: 1280px) 1200px, 94vw"
          />
        </Enter>
      </Container>
    </section>
  );
}
