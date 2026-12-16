"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/components/hooks/use-reduced-motion";
import { Container } from "@/components/ui";
import { PanelLabel, StrokeLast } from "@/components/ui/display-type";
import { Reveal } from "@/components/motion/reveal";
import { CtaStrip } from "@/components/sections/cta-strip";
import { BuildingShowcase } from "@/components/sections/building-showcase";
import {
  ProjectCard,
  type ProjectCardVariant,
} from "@/components/sections/project-card";
import {
  currentlyBuilding,
  projects,
  projectCategories,
  type Project,
} from "@/lib/projects";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;
const filters = ["All", ...projectCategories] as const;
type Filter = (typeof filters)[number];

const countFor = (f: Filter) =>
  f === "All" ? projects.length : projects.filter((p) => p.category === f).length;

type Slot = {
  project: Project;
  variant: ProjectCardVariant;
  flip: boolean;
  /** Grid placement on large screens. */
  className: string;
};

/*
 * Editorial grid on a 12-column track. Spotlighted projects take a full row
 * (image 9 columns, copy 3), alternating sides. The rest run in pairs that
 * alternate big-small and small-big, leaving an empty column between them,
 * with the second card dropped a step for a staggered rhythm. Placement is
 * computed from the visible list, so filtered views keep the same pattern.
 * Class strings stay literal so Tailwind can see them.
 */
function buildLayout(list: Project[], spotlight: boolean): Slot[] {
  const slots: Slot[] = [];
  let features = 0;
  let pairs = 0;
  let inPair = 0;

  list.forEach((project, i) => {
    if (spotlight && project.featured) {
      slots.push({
        project,
        variant: "feature",
        flip: features++ % 2 === 1,
        className: "lg:col-span-12",
      });
      if (inPair) pairs++;
      inPair = 0;
      return;
    }

    const next = list[i + 1];
    const alone = inPair === 0 && (!next || (spotlight && next.featured));
    const bigFirst = pairs % 2 === 0;

    if (alone) {
      slots.push({
        project,
        variant: "landscape",
        flip: false,
        className: "lg:col-span-7 lg:col-start-1",
      });
      pairs++;
      return;
    }

    if (inPair === 0) {
      slots.push({
        project,
        variant: bigFirst ? "landscape" : "portrait",
        flip: false,
        className: bigFirst
          ? "lg:col-span-7 lg:col-start-1"
          : "lg:col-span-4 lg:col-start-1",
      });
      inPair = 1;
    } else {
      slots.push({
        project,
        variant: bigFirst ? "portrait" : "landscape",
        flip: false,
        className: bigFirst
          ? "lg:col-span-4 lg:col-start-9 lg:mt-28"
          : "lg:col-span-7 lg:col-start-6 lg:mt-28",
      });
      inPair = 0;
      pairs++;
    }
  });

  return slots;
}

export function WorkGallery() {
  const [active, setActive] = useState<Filter>("All");
  const reduce = useReducedMotion();

  const visible =
    active === "All"
      ? projects
      : projects.filter((p) => p.category === active);
  const slots = buildLayout(visible, active === "All");

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="relative w-full bg-background py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-8">
            <PanelLabel>Websites</PanelLabel>
            <h2
              id="portfolio-heading"
              className="mt-5 text-balance font-display text-[clamp(2.1rem,4.6vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-foreground"
            >
              <StrokeLast text="Live sites, built for real businesses." />
            </h2>
          </div>
          <p className="max-w-sm text-pretty text-base leading-relaxed text-muted-foreground lg:col-span-4 lg:justify-self-end">
            Every project here is live. Filter by industry, then open a
            project for the brief, what we built and the stack behind it.
          </p>
        </Reveal>

        {/* Filter bar */}
        <Reveal delay={0.08}>
          <div
            role="group"
            aria-label="Filter projects by industry"
            className="mt-12 flex flex-wrap gap-2 border-t border-border-strong pt-7"
          >
            {filters.map((f) => {
              const isActive = f === active;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(f)}
                  className={cn(
                    "relative isolate inline-flex cursor-pointer items-center gap-2 rounded-pill border px-4 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "border-transparent text-white"
                      : "border-border text-muted-foreground hover:border-border-strong hover:text-foreground"
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ duration: 0.4, ease: EASE }}
                      className="absolute inset-0 -z-10 rounded-pill [background-image:linear-gradient(180deg,var(--color-brand-500),var(--color-brand-700))] shadow-glow-sm"
                    />
                  ) : null}
                  {f}
                  <span
                    className={cn(
                      "text-xs tabular-nums",
                      isActive ? "text-white/70" : "text-muted-foreground/70"
                    )}
                  >
                    {countFor(f)}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Grid */}
        <motion.ul
          layout={!reduce}
          className="mt-16 grid gap-y-20 sm:gap-y-24 lg:mt-20 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-32"
        >
          {/* initial={false}: cards in the server HTML render visible instead of
              waiting for hydration; filter changes still animate. */}
          <AnimatePresence mode="popLayout" initial={false}>
            {slots.map(({ project, variant, flip, className }, i) => (
              <motion.li
                key={project.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className={className}
              >
                <ProjectCard
                  project={project}
                  index={projects.indexOf(project)}
                  variant={variant}
                  flip={flip}
                  priority={i < 2}
                />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {/* Sites in progress sit outside the filters, so only under "All". */}
        {active === "All" && currentlyBuilding.length ? (
          <div className="mt-24 space-y-24 lg:mt-32">
            {currentlyBuilding.map((p) => (
              <BuildingShowcase key={p.previewUrl} project={p} />
            ))}
          </div>
        ) : null}

        <CtaStrip
          title="Your website could be next."
          secondary={{
            label: "Web development services",
            href: "/services/web-development",
          }}
          className="mt-24 lg:mt-32"
        />
      </Container>
    </section>
  );
}
