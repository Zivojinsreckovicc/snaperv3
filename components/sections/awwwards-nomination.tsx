import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { Card, Container, Section } from "@/components/ui";
import { Reveal } from "@/components/motion/reveal";

const nomination = {
  project: "Kvart Cafe",
  href: "https://www.awwwards.com/sites/kvart-cafe",
};

/** The Awwwards "W." mark, lifted from the official nominee badge. */
function AwwwardsMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="13.5 16.4 27.5 16.2"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M35.481 16.926l-4.782 14.969h-3.266l-2.584-9.682-2.584 9.682h-3.268l-4.781-14.969h3.713l2.673 10.276 2.524-10.276h3.445l2.524 10.276 2.674-10.276zM37.979 27.083c1.426 0 2.495 1.068 2.495 2.495 0 1.425-1.069 2.495-2.495 2.495-1.425 0-2.495-1.07-2.495-2.495-.001-1.427 1.07-2.495 2.495-2.495" />
    </svg>
  );
}

/**
 * Home page recognition strip: the Awwwards nomination for a client site.
 * It sits under the client logos and borrows their bottom padding, so the
 * section adds none of its own. The whole card is clickable through the
 * link's stretched ::after, leaving one well-named link for assistive tech.
 */
export function AwwwardsNomination() {
  return (
    <Section
      aria-labelledby="awwwards-heading"
      spacing="none"
      surface="default"
    >
      <Container>
        <Reveal>
          <Card className="group overflow-hidden transition-colors duration-300 hover:border-accent/40 focus-within:border-accent/60">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-accent/25 opacity-60 blur-[90px] transition-opacity duration-500 group-hover:opacity-100"
            />

            <div className="relative grid gap-6 p-6 sm:p-8 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-10 lg:px-10">
              <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center gap-1.5 rounded-xl bg-foreground text-background sm:h-24 sm:w-24">
                <AwwwardsMark className="h-auto w-10 sm:w-12" />
                <span className="text-[0.55rem] font-semibold uppercase tracking-[0.18em] sm:text-[0.6rem]">
                  Nominee
                </span>
              </div>

              <div>
                <p className="flex items-center gap-3 text-[0.65rem] font-medium uppercase tracking-[0.16em] text-muted-foreground sm:text-xs">
                  <span aria-hidden="true" className="h-1.5 w-1.5 bg-accent" />
                  Recognition
                </p>
                <h2
                  id="awwwards-heading"
                  className="mt-3 text-2xl font-semibold tracking-[-0.035em] text-foreground sm:text-3xl"
                >
                  Nominated on Awwwards
                </h2>
                <p className="mt-2 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Our website for {nomination.project} is an Awwwards nominee.
                  Awwwards is the international award for web design and
                  development, judged by an industry jury.
                </p>
              </div>

              <a
                href={nomination.href}
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-11 items-center gap-4 text-sm font-medium after:absolute after:inset-0 after:content-['']"
              >
                <span className="decoration-accent underline-offset-4 group-hover:underline group-focus-within:underline">
                  See the nomination
                  <span className="sr-only"> on Awwwards (opens in a new tab)</span>
                </span>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border-strong transition-colors duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground group-focus-within:border-accent group-focus-within:bg-accent group-focus-within:text-accent-foreground">
                  <ArrowUpRight
                    aria-hidden="true"
                    weight="bold"
                    className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                  />
                </span>
              </a>
            </div>
          </Card>
        </Reveal>
      </Container>
    </Section>
  );
}
