import { Container } from "@/components/ui";
import { BrowserFrame } from "@/components/ui/browser-frame";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { PanelLabel } from "@/components/ui/display-type";
import { Reveal } from "@/components/motion/reveal";
import { AppShowcase } from "@/components/sections/app-showcase";
import type { Project } from "@/lib/projects";

/**
 * Screens from the live site: two desktop sections beside the mobile view,
 * then the app (if the project ships one).
 */
export function CaseStudyGallery({ project }: { project: Project }) {
  return (
    <section
      aria-labelledby="gallery-heading"
      className="relative w-full bg-background pb-20 sm:pb-24 lg:pb-28"
    >
      <Container>
        <div className="border-t border-border-strong pt-8 lg:pt-10">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <PanelLabel>On screen</PanelLabel>
              <h2
                id="gallery-heading"
                className="mt-4 text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.03em] text-foreground sm:text-4xl"
              >
                Desktop and mobile
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Captured from the live site at {project.url}.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="space-y-6 lg:col-span-8 lg:space-y-8">
              {project.gallery.slice(0, 2).map((img, i) => (
                <Reveal key={img.src} delay={0.06 * i}>
                  <BrowserFrame
                    src={img.src}
                    alt={img.alt}
                    url={project.url}
                    aspect="aspect-[16/10]"
                    sizes="(min-width: 1024px) 62vw, 94vw"
                  />
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.1} className="lg:col-span-4">
              <div className="mx-auto max-w-[18rem] lg:sticky lg:top-28 lg:max-w-none">
                <PhoneFrame
                  src={project.mobile.src}
                  alt={project.mobile.alt}
                  statusBar={project.statusBar}
                  sizes="(min-width: 1024px) 28vw, 18rem"
                />
              </div>
            </Reveal>
          </div>
        </div>

        {project.app ? (
          <div className="mt-20 border-t border-border-strong pt-8 lg:mt-24 lg:pt-10">
            <Reveal>
              <PanelLabel>The app</PanelLabel>
              <h2 className="mt-4 text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.03em] text-foreground sm:text-4xl">
                {project.app.name} on {project.app.platform}
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="mt-10">
              <AppShowcase
                project={{ ...project, app: project.app }}
                showCaseStudyLink={false}
              />
            </Reveal>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
