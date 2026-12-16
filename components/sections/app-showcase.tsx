import Image from "next/image";
import Link from "next/link";
import { AppleLogo, ArrowUpRight, Check } from "@phosphor-icons/react/ssr";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { projectPath, type Project, type ProjectApp } from "@/lib/projects";

type AppShowcaseProps = {
  project: Project & { app: ProjectApp };
  /** Show a link to the project's case study (off on the case study itself). */
  showCaseStudyLink?: boolean;
  headingLevel?: 2 | 3;
};

/**
 * One mobile app: icon, summary, feature list and store link beside three
 * fanned phone screens. Server component; the fan is pure CSS transforms and
 * flattens to a simple row on small screens.
 */
export function AppShowcase({
  project,
  showCaseStudyLink = true,
  headingLevel = 3,
}: AppShowcaseProps) {
  const { app } = project;
  const Title = `h${headingLevel}` as const;
  const [left, center, right] = app.screens;

  return (
    <div className="relative grid gap-12 overflow-hidden rounded-[1.75rem] border border-border bg-card p-6 shadow-soft sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-accent/20 blur-[120px]"
      />

      <div className="relative lg:col-span-6">
        <div className="flex items-center gap-4">
          <Image
            src={app.icon.src}
            alt={app.icon.alt}
            width={64}
            height={64}
            className="h-16 w-16 rounded-[1.1rem] border border-border shadow-soft"
          />
          <div>
            <Title className="text-2xl font-semibold tracking-tight text-foreground">
              {app.name} app
            </Title>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {app.platform} · {project.industry}, {project.location}
            </p>
          </div>
        </div>

        <p className="mt-6 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          {app.summary}
        </p>

        <ul className="mt-6 space-y-2.5">
          {app.features.map((f) => (
            <li
              key={f}
              className="flex items-start gap-3 text-sm text-foreground sm:text-base"
            >
              <Check
                weight="bold"
                aria-hidden="true"
                className="mt-1 h-4 w-4 shrink-0 text-accent"
              />
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={app.storeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2.5 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <AppleLogo weight="fill" aria-hidden="true" className="h-5 w-5" />
            {app.storeLabel}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          {showCaseStudyLink ? (
            <Link
              href={projectPath(project.slug)}
              className="group inline-flex h-12 items-center gap-2 rounded-full border border-border-strong px-5 text-sm font-medium text-foreground transition-colors hover:border-accent"
            >
              {project.title} case study
              <ArrowUpRight
                weight="bold"
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          ) : null}
        </div>
      </div>

      {/* Fanned phones */}
      <div className="relative lg:col-span-6">
        <div className="mx-auto flex max-w-xl items-end justify-center gap-3 sm:gap-5">
          {left ? (
            <PhoneFrame
              src={left.src}
              alt={left.alt}
              sizes="(min-width: 1024px) 14vw, 28vw"
              className="w-[30%] translate-y-6 -rotate-6 sm:translate-y-8"
            />
          ) : null}
          {center ? (
            <PhoneFrame
              src={center.src}
              alt={center.alt}
              sizes="(min-width: 1024px) 16vw, 34vw"
              className="relative z-10 w-[36%]"
            />
          ) : null}
          {right ? (
            <PhoneFrame
              src={right.src}
              alt={right.alt}
              sizes="(min-width: 1024px) 14vw, 28vw"
              className="w-[30%] translate-y-6 rotate-6 sm:translate-y-8"
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
