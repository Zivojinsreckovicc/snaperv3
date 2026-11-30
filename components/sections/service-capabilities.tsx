import type { CSSProperties } from "react";
import { PanelStack, PanelStackItem } from "@/components/motion/panel-stack";
import { Spotlight } from "@/components/motion/spotlight";
import { Container } from "@/components/ui";
import { PanelLabel, StrokeLast, pad } from "@/components/ui/display-type";
import type { ServiceContent } from "@/lib/services-data";
import { cn } from "@/lib/utils";

const tones = ["tone-base", "tone-inverse", "tone-accent"] as const;

/**
 * Sticky intro on the left; capability cards stack over each other on the
 * right. Cards are short, so phones get a CSS-only sticky pile as well.
 */
export function ServiceCapabilities({ service }: { service: ServiceContent }) {
  const caps = service.capabilities;
  const total = caps.length;

  return (
    <section
      aria-labelledby="capabilities-heading"
      className="relative w-full bg-background py-24 text-foreground sm:py-32"
    >
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <PanelLabel>Capabilities</PanelLabel>
            <h2
              id="capabilities-heading"
              className="mt-6 text-balance font-display text-[clamp(2.25rem,4.4vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
            >
              <StrokeLast text="Built to do the heavy lifting." />
            </h2>
            <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
              The detail behind {service.kicker.toLowerCase()}, and how each
              piece earns its place.
            </p>
          </div>
        </div>

        <PanelStack top={112} step={16} className="lg:col-span-7">
          {caps.map((c, i) => (
            <PanelStackItem
              key={c.title}
              level={i}
              recede={i < total - 1}
              depth={0.95}
              travel={i < total - 1 ? "16vh" : undefined}
              className="pb-3 max-lg:sticky max-lg:top-[calc(5.75rem+var(--i)*0.75rem)]"
              style={{ "--i": i } as CSSProperties}
              innerClassName="rounded-[1.75rem]"
            >
              <article
                className={cn(
                  tones[i % tones.length],
                  "relative isolate flex min-h-[17rem] flex-col overflow-hidden rounded-[1.75rem] bg-tone p-7 text-tone-fg ring-1 ring-inset ring-tone-rule sm:p-9 lg:min-h-[21rem] lg:p-10"
                )}
              >
                <span aria-hidden="true" className="panel-sheen" />
                <Spotlight />
                <div className="relative flex items-start justify-between gap-6">
                  <span
                    aria-hidden="true"
                    className="text-stroke font-display text-[clamp(3.25rem,5.5vw,5.5rem)] font-semibold leading-[0.85] tracking-[-0.06em]"
                  >
                    {pad(i + 1)}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-xs font-medium tabular-nums tracking-[0.12em] text-tone-muted"
                  >
                    {pad(i + 1)} / {pad(total)}
                  </span>
                </div>
                <h3 className="relative mt-auto pt-10 font-display text-2xl font-semibold tracking-[-0.03em] sm:text-3xl lg:text-[2.5rem] lg:leading-[1.05]">
                  {c.title}
                </h3>
                <p className="relative mt-3 max-w-md text-pretty text-base leading-relaxed text-tone-muted sm:text-lg">
                  {c.desc}
                </p>
              </article>
            </PanelStackItem>
          ))}
        </PanelStack>
      </Container>
    </section>
  );
}
