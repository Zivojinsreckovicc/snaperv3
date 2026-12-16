import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { MediaReveal } from "@/components/motion/media-reveal";
import { PhoneFrame } from "@/components/ui/phone-frame";
import type { BuildingProject } from "@/lib/projects";

/**
 * A site that's still in progress: desktop and mobile previews side by side
 * under a "Currently building" marker. The whole block opens the preview
 * deployment. nofollow, because the preview address is temporary.
 */
export function BuildingShowcase({ project }: { project: BuildingProject }) {
  const host = project.previewUrl.replace(/^https?:\/\//, "");

  return (
    <a
      href={project.previewUrl}
      target="_blank"
      rel="noopener nofollow"
      aria-label={`${project.title}, currently building. Preview the site (opens in a new tab)`}
      className="group block rounded-[1.5rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <span className="inline-flex items-center gap-2.5 rounded-pill border border-border-strong px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-foreground">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70 motion-reduce:hidden" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          Currently building
        </span>
        <span className="text-sm text-muted-foreground">
          {project.location} · {project.year}
        </span>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:gap-8">
        <MediaReveal className="lg:col-span-8">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-muted">
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              sizes="(min-width: 1024px) 62vw, 92vw"
              className="object-cover object-top transition-transform duration-[900ms] ease-[var(--ease-expo)] group-hover:scale-[1.03]"
            />
            <span className="pointer-events-none absolute bottom-5 left-5 hidden rounded-pill bg-white px-4 py-2 text-[13px] font-medium text-black shadow-[0_1px_2px_rgba(0,0,0,0.2)] ring-1 ring-black/10 sm:inline-flex">
              Work in progress
            </span>
          </div>
        </MediaReveal>

        <MediaReveal delay={0.1} className="hidden lg:col-span-4 lg:block">
          <div
            className="relative h-full overflow-hidden rounded-[1.5rem]"
            style={{ backgroundColor: project.tone }}
          >
            <div className="absolute left-1/2 top-[10%] w-[58%] -translate-x-1/2 transition-transform duration-700 ease-[var(--ease-expo)] group-hover:-translate-y-[3%]">
              <PhoneFrame
                src={project.mobile.src}
                alt={project.mobile.alt}
                statusBar={project.statusBar}
                sizes="(min-width: 1024px) 16vw, 50vw"
              />
            </div>
          </div>
        </MediaReveal>
      </div>

      <div className="mt-7 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className="lg:col-span-8">
          <h3 className="text-2xl font-medium tracking-tight text-foreground transition-colors group-hover:text-accent sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.16em] text-accent">
            {project.industry}
          </p>
          <p className="mt-3 max-w-2xl text-pretty text-[15px] leading-relaxed text-muted-foreground">
            {project.blurb}
          </p>
        </div>
        <div className="lg:col-span-4">
          <span className="inline-flex items-center gap-3 text-sm font-medium text-foreground">
            <span className="decoration-accent underline-offset-4 group-hover:underline">
              Preview the build
            </span>
            <span
              aria-hidden="true"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong transition-colors duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground"
            >
              <ArrowUpRight weight="bold" className="h-4 w-4" />
            </span>
          </span>
          <p className="mt-2 font-mono text-xs text-muted-foreground">{host}</p>
        </div>
      </div>
    </a>
  );
}
