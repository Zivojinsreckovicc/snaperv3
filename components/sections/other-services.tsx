import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { Container } from "@/components/ui";
import { PanelLabel, StrokeLast } from "@/components/ui/display-type";
import { servicesContent } from "@/lib/services-data";

/**
 * Typographic index of the remaining services. Hovering a row floods it
 * with the accent from below and nudges the name forward.
 */
export function OtherServices({ currentSlug }: { currentSlug: string }) {
  const others = servicesContent.filter((s) => s.id !== currentSlug);

  return (
    <section
      aria-labelledby="other-services-heading"
      className="relative w-full bg-background py-24 text-foreground sm:py-32"
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h2
            id="other-services-heading"
            className="text-balance font-display text-[clamp(2.25rem,5vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.045em] lg:col-span-8"
          >
            <StrokeLast text="Explore the rest of the stack." />
          </h2>
          <p className="max-w-sm text-pretty text-base leading-relaxed text-muted-foreground lg:col-span-4 lg:justify-self-end">
            Most projects combine a few of these. They are built to work as one
            connected system.
          </p>
        </div>

        <ul className="mt-14 border-b border-border-strong lg:mt-20">
          {others.map((s) => (
            <li key={s.id} className="border-t border-border-strong">
              <Link
                href={`/services/${s.id}`}
                className="group relative isolate grid grid-cols-[2rem_1fr_auto] items-center gap-x-4 overflow-hidden px-1 py-7 outline-offset-[-2px] sm:grid-cols-[4rem_1fr_auto] sm:px-4 lg:grid-cols-[6rem_1fr_auto] lg:py-9"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-accent transition-transform duration-500 ease-[var(--ease-expo)] group-hover:scale-y-100 group-focus-visible:scale-y-100"
                />
                <span className="self-start pt-2 text-xs font-medium tabular-nums text-muted-foreground transition-colors duration-300 group-hover:text-white/70 group-focus-visible:text-white/70 lg:pt-3">
                  {s.num}
                </span>
                <span className="min-w-0 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-2 lg:group-hover:translate-x-4">
                  <span className="block text-balance font-display text-[clamp(1.6rem,3.6vw,3.75rem)] font-semibold uppercase leading-[0.95] tracking-[-0.05em] text-foreground transition-colors duration-300 group-hover:text-white group-focus-visible:text-white">
                    {s.kicker}
                  </span>
                  <span className="mt-2 block text-sm text-muted-foreground transition-colors duration-300 group-hover:text-white/80 group-focus-visible:text-white/80 sm:text-base">
                    {s.title}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border-strong text-foreground transition-all duration-500 ease-[var(--ease-spring)] group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-accent group-focus-visible:border-white group-focus-visible:bg-white group-focus-visible:text-accent sm:h-14 sm:w-14"
                >
                  <ArrowUpRight weight="bold" className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <PanelLabel>
            <Link
              href="/services"
              className="transition-colors hover:text-foreground"
            >
              All Services
            </Link>
          </PanelLabel>
        </div>
      </Container>
    </section>
  );
}
