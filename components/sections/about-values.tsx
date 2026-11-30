import { Container } from "@/components/ui";
import { pad } from "@/components/ui/display-type";
import { ChapterMark } from "./about-chapter";

const values: { title: string; body: string }[] = [
  {
    title: "Purpose over profit",
    body: "We build things that matter. Every project should solve a real problem, not just fill a folder. If it doesn't add value to your business, we won't suggest it.",
  },
  {
    title: "Speed & precision",
    body: "Fast doesn't mean sloppy. We move quickly because we know what works. No endless revisions, no scope creep, just efficient execution that gets you results.",
  },
  {
    title: "Partnership mindset",
    body: "We're not just service providers, we're invested in your success. Your wins are our wins. That's why we stick around long after launch to help you grow.",
  },
];

/** Chapter 02: values as large principles that ink in as you read them. */
export function AboutValues() {
  return (
    <section
      id="values"
      aria-labelledby="values-heading"
      className="relative bg-background py-24 sm:py-32"
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4 lg:pt-3">
            <ChapterMark id="values" />
          </div>
          <div className="lg:col-span-8">
            <h2
              id="values-heading"
              className="text-balance font-display text-[clamp(2.25rem,4.6vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
            >
              What drives us every day.
            </h2>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              These aren&apos;t just words on a wall, they&apos;re how we work.
            </p>
          </div>
        </div>

        <ol className="mt-16 border-b border-border-strong lg:mt-24">
          {values.map((v, i) => (
            <li
              key={v.title}
              className="grid items-baseline gap-4 border-t border-border-strong py-10 lg:grid-cols-12 lg:gap-8 lg:py-14"
            >
              <span className="text-sm font-medium tabular-nums text-accent lg:col-span-1">
                {pad(i + 1)}
              </span>
              <h3 className="ink-on-view text-balance font-display text-[clamp(2.25rem,4.8vw,5rem)] font-semibold leading-[1] tracking-[-0.045em] text-foreground lg:col-span-6">
                {v.title}
              </h3>
              <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground lg:col-span-5">
                {v.body}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
