import { Container } from "@/components/ui";
import { pad } from "@/components/ui/display-type";
import { ChapterMark } from "./about-chapter";

const reasons: { title: string; body: string }[] = [
  {
    title: "No project managers, no confusion",
    body: "You talk directly to the people building your project. Faster decisions, clearer communication, better results.",
  },
  {
    title: "Results-focused, not feature-focused",
    body: "We don't add bells and whistles just because we can. Every element serves a purpose: to drive action and grow your business.",
  },
  {
    title: "Built for speed and scale",
    body: "Fast loading times, mobile-optimized, SEO-ready. Your site won't slow down as you grow, it'll grow with you.",
  },
  {
    title: "Automation that actually works",
    body: "We don't just integrate AI because it's trendy. We build smart systems that handle the repetitive stuff so you can focus on growth.",
  },
  {
    title: "Long-term partnership",
    body: "We don't disappear after launch. Need updates? Have questions? Want to expand? We're here for the long haul.",
  },
  {
    title: "Transparent process",
    body: "No hidden fees, no surprise costs, no confusing jargon. We explain everything in plain English and stick to our agreements.",
  },
];

/** Chapter 04: an editorial index of reasons, ruled like a magazine page. */
export function AboutWhy() {
  return (
    <section
      id="why-snaper"
      aria-labelledby="why-heading"
      className="relative bg-background py-24 sm:py-32"
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4 lg:pt-3">
            <ChapterMark id="why-snaper" />
          </div>
          <div className="lg:col-span-8">
            <h2
              id="why-heading"
              className="text-balance font-display text-[clamp(2.25rem,4.6vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
            >
              What makes us different.
            </h2>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              You have options. Here&apos;s why businesses choose us over
              everyone else.
            </p>
          </div>
        </div>

        <ol className="mt-16 grid gap-x-10 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3">
          {reasons.map(({ title, body }, i) => (
            <li
              key={title}
              className="group relative border-t border-border-strong pb-12 pt-7"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -top-px h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-x-100"
              />
              <span className="text-xs font-medium tabular-nums text-muted-foreground transition-colors duration-300 group-hover:text-accent">
                {pad(i + 1)}
              </span>
              <h3 className="mt-6 text-balance font-display text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl">
                {title}
              </h3>
              <p className="mt-3 max-w-sm text-pretty text-base leading-relaxed text-muted-foreground">
                {body}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
