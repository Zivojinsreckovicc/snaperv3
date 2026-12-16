import { Container } from "@/components/ui";
import { PanelLabel, StrokeLast } from "@/components/ui/display-type";
import { Reveal } from "@/components/motion/reveal";
import { CtaLink } from "@/components/ui/cta-link";
import { contactCta } from "@/lib/site";
import { AppShowcase } from "@/components/sections/app-showcase";
import { appProjects } from "@/lib/projects";

/** Mobile apps we've shipped, each beside its fanned screens. */
export function WorkApps() {
  if (appProjects.length === 0) return null;

  return (
    <section
      id="apps"
      aria-labelledby="apps-heading"
      className="relative w-full bg-background py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-8">
            <PanelLabel>Mobile apps</PanelLabel>
            <h2
              id="apps-heading"
              className="mt-5 text-balance font-display text-[clamp(2.1rem,4.6vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-foreground"
            >
              <StrokeLast text="Apps that work with the website." />
            </h2>
          </div>
          <p className="max-w-sm text-pretty text-base leading-relaxed text-muted-foreground lg:col-span-4 lg:justify-self-end">
            When the website isn&apos;t enough, we build the app too, sharing
            the same brand and connected to the same business.
          </p>
        </Reveal>

        <div className="mt-12 space-y-8 border-t border-border-strong pt-10">
          {appProjects.map((project, i) => (
            <Reveal key={project.slug} delay={0.05 * i}>
              <AppShowcase project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <CtaLink href={contactCta.href}>Plan your app with us</CtaLink>
          <p className="text-sm text-muted-foreground">
            Website, app or both, under one brand.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
