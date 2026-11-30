import { ScrollLit } from "@/components/motion/scroll-lit";
import { Spotlight } from "@/components/motion/spotlight";
import { Container } from "@/components/ui";
import {
  GiantNumeral,
  PanelLabel,
  StrokeLast,
  pad,
} from "@/components/ui/display-type";
import type { ServiceContent } from "@/lib/services-data";
import { cn } from "@/lib/utils";

const panel =
  "relative isolate overflow-hidden rounded-[1.75rem] bg-tone text-tone-fg ring-1 ring-inset ring-tone-rule lg:rounded-[2.5rem]";

/** Narrative + deliverables, as the first panel sliding over the hero. */
export function ServiceOverview({ service }: { service: ServiceContent }) {
  return (
    <section
      aria-labelledby="overview-heading"
      className={cn("tone-base", panel)}
    >
      <span aria-hidden="true" className="panel-sheen" />
      <Spotlight />

      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <PanelLabel>Overview</PanelLabel>
          </div>
          <h2
            id="overview-heading"
            className="text-balance font-display text-[clamp(2.25rem,5vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.045em] lg:col-span-8"
          >
            <StrokeLast text="What you get, and why it works." />
          </h2>
        </div>

        <div className="mt-12 grid lg:mt-20 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-8 lg:col-span-8 lg:col-start-5 lg:space-y-10">
            {service.overview.map((p) => (
              <ScrollLit
                key={p}
                text={p}
                className="text-pretty font-display text-[clamp(1.25rem,2.05vw,2rem)] font-medium leading-[1.32] tracking-[-0.02em]"
              />
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-6 lg:mt-24 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <PanelLabel>What&apos;s included</PanelLabel>
          </div>
          <ul className="grid sm:grid-cols-2 sm:gap-x-10 lg:col-span-8">
            {service.deliverables.map((d, i) => (
              <li
                key={d}
                className="view-rise flex items-baseline gap-5 border-t border-tone-rule py-5 font-display text-lg font-medium tracking-[-0.02em] sm:text-xl lg:py-6 lg:text-2xl"
              >
                <span className="w-5 shrink-0 font-sans text-[0.68rem] font-medium tabular-nums tracking-normal text-tone-muted">
                  {pad(i + 1)}
                </span>
                {d}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/** Headline outcomes as giant figures on an accent panel. */
export function ServiceOutcomes({ service }: { service: ServiceContent }) {
  return (
    <section
      aria-labelledby="outcomes-label"
      className={cn("tone-accent", panel)}
    >
      <span aria-hidden="true" className="panel-sheen" />
      <Spotlight />
      <GiantNumeral className="-bottom-[0.22em] -right-[0.05em] text-[clamp(11rem,30vw,30rem)]">
        {service.num}
      </GiantNumeral>

      <Container className="relative flex flex-col py-10 sm:py-12 lg:min-h-[62svh] lg:py-12">
        <div className="flex items-center justify-between gap-4 border-b border-tone-rule pb-5">
          <PanelLabel id="outcomes-label">{service.kicker}</PanelLabel>
          <span
            aria-hidden="true"
            className="text-xs font-medium tabular-nums tracking-[0.12em] text-tone-muted"
          >
            {service.num}
          </span>
        </div>

        <dl className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-0 lg:mt-auto lg:pt-16">
          {service.outcomes.map((o, i) => (
            <div
              key={o.label}
              className={cn(
                "flex flex-col",
                i > 0 && "sm:border-l sm:border-tone-rule sm:pl-6 lg:pl-10",
                i < service.outcomes.length - 1 && "sm:pr-6 lg:pr-10"
              )}
            >
              <dt className="order-2 mt-4 max-w-[16rem] text-pretty text-sm text-tone-muted sm:text-base">
                {o.label}
              </dt>
              <dd className="order-1 whitespace-nowrap font-display text-[clamp(2.75rem,5.2vw,6.25rem)] font-semibold leading-[0.9] tracking-[-0.055em]">
                {o.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
