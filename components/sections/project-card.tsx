import Image from "next/image";
import Link from "next/link";
import { AppleLogo, ArrowUpRight } from "@phosphor-icons/react/ssr";
import { AwwwardsMark } from "@/components/ui/awwwards-mark";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { pad } from "@/components/ui/display-type";
import { MediaReveal } from "@/components/motion/media-reveal";
import { projectPath, type Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

export type ProjectCardVariant = "feature" | "landscape" | "portrait";

type ProjectCardProps = {
  project: Project;
  /** Zero-based position, shown as "01". Omit to hide the index. */
  index?: number;
  /**
   * feature: large desktop shot with a side column of copy.
   * landscape: full-bleed desktop shot, copy below.
   * portrait: the mobile shot on a panel in the client's colour, copy below.
   */
  variant?: ProjectCardVariant;
  /** Feature only: put the image on the right and the copy on the left. */
  flip?: boolean;
  /** Service pills over the image (feature and landscape). */
  pills?: boolean;
  /** Heading level for the title, to keep the outline valid per page. */
  headingLevel?: 2 | 3;
  priority?: boolean;
  sizes?: string;
};

const RADIUS = 24;

/** Round badges for recognition, stacked in the image's top-right corner. */
function Badges({ project }: { project: Project }) {
  if (!project.award && !project.app) return null;
  return (
    <div className="pointer-events-none absolute right-4 top-4 flex flex-col gap-2 sm:right-5 sm:top-5">
      {project.award ? (
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-black ring-1 ring-black/10 sm:h-14 sm:w-14">
          <AwwwardsMark className="h-auto w-5 sm:w-6" />
        </span>
      ) : null}
      {project.app ? (
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-black ring-1 ring-black/10 sm:h-14 sm:w-14">
          <AppleLogo weight="fill" className="h-5 w-5 sm:h-6 sm:w-6" />
        </span>
      ) : null}
    </div>
  );
}

function Pills({ items }: { items: string[] }) {
  return (
    <div className="pointer-events-none absolute bottom-5 left-5 right-20 hidden flex-wrap gap-2 sm:flex">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-pill bg-white px-4 py-2 text-[13px] font-medium text-black shadow-[0_1px_2px_rgba(0,0,0,0.2)] ring-1 ring-black/10"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

/** Small arrow that slides in beside the title on hover. */
function TitleArrow() {
  return (
    <ArrowUpRight
      weight="bold"
      aria-hidden="true"
      className="h-[0.8em] w-[0.8em] shrink-0 -translate-x-1 translate-y-1 text-accent opacity-0 transition-all duration-300 ease-[var(--ease-expo)] group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
    />
  );
}

/**
 * A portfolio card that links to the project's case study. The whole card is
 * one link with a descriptive name; the live site is linked from the case
 * study, so cards never nest anchors. Server-safe markup.
 */
export function ProjectCard({
  project,
  index,
  variant = "landscape",
  flip = false,
  pills = true,
  headingLevel = 3,
  priority = false,
  sizes,
}: ProjectCardProps) {
  const Title = `h${headingLevel}` as const;
  const label = [index !== undefined ? pad(index + 1) : null, project.category]
    .filter(Boolean)
    .join(" · ");
  const pillItems = pills ? project.services : [];

  /* ---------------------------- Media ---------------------------- */

  const media =
    variant === "portrait" ? (
      <div
        className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]"
        style={{ backgroundColor: project.tone }}
      >
        <div className="absolute left-1/2 top-[11%] w-[56%] -translate-x-1/2 transition-transform duration-700 ease-[var(--ease-expo)] group-hover:-translate-y-[3%]">
          <PhoneFrame
            src={project.mobile.src}
            alt={project.mobile.alt}
            statusBar={project.statusBar}
            priority={priority}
            sizes={sizes ?? "(min-width: 1024px) 16vw, 50vw"}
          />
        </div>
        <Badges project={project} />
      </div>
    ) : (
      <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-muted">
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          priority={priority}
          sizes={
            sizes ??
            (variant === "feature"
              ? "(min-width: 1024px) 70vw, 92vw"
              : "(min-width: 1024px) 54vw, 92vw")
          }
          className="object-cover object-top transition-transform duration-[900ms] ease-[var(--ease-expo)] group-hover:scale-[1.03]"
        />
        {pillItems.length ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-2/5 bg-gradient-to-t from-black/55 to-transparent sm:block"
          />
        ) : null}
        <Badges project={project} />
        {pillItems.length ? <Pills items={pillItems} /> : null}
      </div>
    );

  const linkClass =
    "group relative block rounded-[1.5rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background";

  /* --------------------------- Feature --------------------------- */

  if (variant === "feature") {
    return (
      <Link
        href={projectPath(project.slug)}
        aria-label={`${project.title} case study`}
        className={cn(linkClass, "lg:grid lg:grid-cols-12 lg:gap-8")}
      >
        <MediaReveal
          radius={RADIUS}
          className={cn(
            "lg:row-start-1",
            flip ? "lg:col-span-9 lg:col-start-4" : "lg:col-span-9 lg:col-start-1"
          )}
        >
          {media}
        </MediaReveal>

        <div
          className={cn(
            "mt-7 flex flex-col justify-between gap-8 lg:row-start-1 lg:mt-0 lg:py-1",
            flip ? "lg:col-span-3 lg:col-start-1" : "lg:col-span-3 lg:col-start-10"
          )}
        >
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
              {label}
            </p>
            <Title className="mt-4 flex items-start gap-2 font-display text-[clamp(1.75rem,2.6vw,2.5rem)] font-medium leading-[1.05] tracking-[-0.035em] text-foreground">
              {project.title}
              <TitleArrow />
            </Title>
            <p className="mt-3 text-sm text-muted-foreground">
              {project.location} · {project.year}
            </p>
          </div>

          <div>
            <p className="text-pretty text-lg leading-snug text-foreground/90 lg:text-xl">
              {project.blurb}
            </p>
            <span className="mt-6 inline-flex items-center gap-3 text-sm font-medium text-foreground">
              <span className="decoration-accent underline-offset-4 group-hover:underline">
                Read the case study
              </span>
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong transition-colors duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground"
              >
                <ArrowUpRight weight="bold" className="h-4 w-4" />
              </span>
            </span>
          </div>
        </div>
      </Link>
    );
  }

  /* ---------------------- Landscape / portrait ------------------- */

  return (
    <Link
      href={projectPath(project.slug)}
      aria-label={`${project.title} case study`}
      className={linkClass}
    >
      <MediaReveal radius={RADIUS}>{media}</MediaReveal>

      <div className="mt-6 px-0.5">
        <div className="flex items-baseline justify-between gap-4">
          <Title className="flex items-center gap-1.5 text-xl font-medium tracking-tight text-foreground sm:text-2xl">
            {project.title}
            <TitleArrow />
          </Title>
          <span className="shrink-0 text-xs text-muted-foreground sm:text-sm">
            {project.year}
          </span>
        </div>
        <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.16em] text-accent">
          {label}
          <span className="normal-case tracking-normal text-muted-foreground">
            {" "}
            · {project.location}
          </span>
        </p>
        <p className="mt-3 max-w-md text-pretty text-[15px] leading-relaxed text-muted-foreground">
          {project.blurb}
        </p>
      </div>
    </Link>
  );
}
