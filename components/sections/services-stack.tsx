import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { PanelStackItem } from "@/components/motion/panel-stack";
import { Spotlight } from "@/components/motion/spotlight";
import { Container } from "@/components/ui";
import {
  GiantNumeral,
  IndexCounter,
  PanelLabel,
  StrokeLast,
  pad,
} from "@/components/ui/display-type";
import { servicesContent, type ServiceContent } from "@/lib/services-data";
import { cn } from "@/lib/utils";

/** Surfaces cycle so each arriving panel visibly covers the last. */
const tones = ["tone-base", "tone-inverse", "tone-accent"] as const;

function ServicePanel({
  service,
  index,
  total,
}: {
  service: ServiceContent;
  index: number;
  total: number;
}) {
  const tone = tones[index % tones.length];
  const titleId = `${service.id}-title`;

  return (
    <article
      aria-labelledby={titleId}
      className={cn(
        tone,
        "relative isolate flex flex-col overflow-hidden rounded-[1.75rem] bg-tone text-tone-fg ring-1 ring-inset ring-tone-rule lg:min-h-[calc(100svh-11rem)] lg:rounded-[2.5rem]"
      )}
    >
      <span aria-hidden="true" className="panel-sheen" />
      <Spotlight />
      <GiantNumeral className="-bottom-[0.2em] -right-[0.05em] text-[clamp(11rem,32vw,32rem)]">
        {service.num}
      </GiantNumeral>

      <Container className="relative flex flex-1 flex-col py-7 sm:py-10 lg:py-11">
        {/* Meta row */}
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-b border-tone-rule pb-5">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <IndexCounter current={index + 1} total={total} />
            <PanelLabel as="span">{service.kicker}</PanelLabel>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-tone-muted sm:text-xs">
            {service.tools.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>

        <h2
          id={titleId}
          className="mt-10 max-w-[16ch] text-balance font-display text-[clamp(2.4rem,min(5.6vw,10vh),6.25rem)] font-semibold leading-[0.98] tracking-[-0.045em] lg:mt-auto lg:pt-12"
        >
          <StrokeLast text={service.title} />
        </h2>

        <div className="mt-10 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col items-start lg:col-span-5">
            <p className="max-w-md text-pretty text-base leading-relaxed text-tone-muted lg:text-[1.05rem]">
              {service.desc}
            </p>
            <Link
              href={`/services/${service.id}`}
              className="group mt-8 inline-flex items-center gap-3 rounded-full border border-tone-fg/25 py-2 pl-5 pr-2 text-sm font-medium transition-colors duration-300 hover:border-tone-fg hover:bg-tone-fg hover:text-tone focus-visible:outline-tone-fg"
            >
              Explore {service.kicker.toLowerCase()}
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-tone-fg text-tone transition-transform duration-500 ease-[var(--ease-spring)] group-hover:rotate-45 group-hover:bg-tone group-hover:text-tone-fg"
              >
                <ArrowUpRight weight="bold" className="h-4 w-4" />
              </span>
            </Link>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.18em] text-tone-muted sm:text-xs">
              What&apos;s included
            </p>
            <ul className="mt-3 grid sm:grid-cols-2 sm:gap-x-8">
              {service.deliverables.map((d, i) => (
                <li
                  key={d}
                  className="flex items-baseline gap-4 border-t border-tone-rule py-3 text-sm font-medium sm:text-base"
                >
                  <span className="w-5 shrink-0 text-[0.68rem] tabular-nums text-tone-muted">
                    {pad(i + 1)}
                  </span>
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </article>
  );
}

/**
 * The five services as full-height panels that stack over one another.
 * Returns stack items only; render inside a <PanelStack> (after the hero).
 */
export function ServicesStack() {
  const total = servicesContent.length;
  return (
    <>
      {servicesContent.map((service, i) => (
        <PanelStackItem
          key={service.id}
          level={i}
          anchorId={service.id}
          recede={i < total - 1}
          className="px-2.5 pb-2.5 sm:px-4 sm:pb-4 lg:px-5"
          innerClassName="rounded-[1.75rem] lg:rounded-[2.5rem]"
        >
          <ServicePanel service={service} index={i} total={total} />
        </PanelStackItem>
      ))}
    </>
  );
}
