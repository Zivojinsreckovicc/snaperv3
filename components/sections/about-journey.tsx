import type { CSSProperties } from "react";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import { ChapterMark } from "./about-chapter";

const milestones: { year: string; title: string; body: string }[] = [
  {
    year: "2021",
    title: "The beginning",
    body: "Two friends with laptops, big dreams, and zero budget. Started building websites for local businesses from a small apartment in Novi Sad.",
  },
  {
    year: "2022",
    title: "First international client",
    body: "Landed our first project outside Serbia. Realized that good work speaks all languages. Started thinking bigger.",
  },
  {
    year: "2023",
    title: "Process refinement",
    body: "After 50+ projects, we figured out what actually moves the needle. Developed our signature approach: purpose-driven design with automated workflows.",
  },
  {
    year: "2024",
    title: "AI integration",
    body: "Started incorporating AI automation into every project. Not because it's trendy, but because it actually saves our clients time and money.",
  },
  {
    // "Today" always shows the current year. The about page revalidates
    // daily, so it rolls over on 1 January without a redeploy.
    year: String(new Date().getFullYear()),
    title: "Today",
    body: "Working with businesses across Europe and beyond. Same small team, same values, bigger impact. Ready to help you write your success story.",
  },
];

/* Horizontal-mode geometry, in vw. Single source for the CSS (passed as
   custom properties) and for when each year inks in. */
const LEAD = 40;
const ITEM = 34;
const SHIFT = milestones.length * ITEM + LEAD - 100;
const n = milestones.length;

const pct = (v: number) => `${(Math.min(Math.max(v, 0), 1) * 100).toFixed(2)}%`;

/** A year inks in as its column crosses ~70% of the viewport width. */
function yearRange(i: number) {
  const center = LEAD + (i + 0.5) * ITEM;
  const end = Math.min((center - 70) / SHIFT, 0.97);
  return { "--lit-start": pct(end - 0.1), "--lit-end": pct(end) };
}

/** Scrubber ticks light as the progress line reaches them. */
function tickRange(i: number) {
  const at = i / (n - 1);
  return { "--lit-start": pct(at - 0.02), "--lit-end": pct(at) };
}

/**
 * Chapter 03. On desktop (where scroll-driven animations are supported) the
 * section pins and vertical scroll walks a horizontal timeline from 2021 to
 * today, with a scrubber tracking progress. Everywhere else it is a plain
 * vertical timeline. Pure CSS, see `.journey*` in globals.css.
 */
export function AboutJourney() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="journey relative bg-background"
      style={
        {
          "--journey-lead": `${LEAD}vw`,
          "--journey-item": `${ITEM}vw`,
          "--journey-shift": `${SHIFT}vw`,
        } as CSSProperties
      }
    >
      <div className="journey-pin relative">
        <div className="journey-track mx-auto w-full max-w-7xl px-6 py-24 sm:px-8 sm:py-32 lg:px-10">
          <div className="journey-lead">
            <ChapterMark id="journey" />
            <h2
              id="journey-heading"
              className="mt-6 text-balance font-display text-[clamp(2.5rem,5vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
            >
              From idea to <span className="text-gradient">impact.</span>
            </h2>
            <p className="mt-6 max-w-sm text-pretty text-lg leading-relaxed text-muted-foreground">
              Every milestone that shaped who we are today.
            </p>
            <span
              aria-hidden="true"
              className="journey-hint mt-10 hidden text-accent"
            >
              <ArrowRight weight="bold" className="h-6 w-6" />
            </span>
          </div>

          <ol className="journey-list mt-14 border-b border-border-strong">
            {milestones.map((m, i) => (
              <li
                key={m.year}
                className="journey-item grid gap-3 border-t border-border-strong py-8 sm:grid-cols-[9rem_1fr] sm:gap-10 sm:py-10"
                style={yearRange(i) as CSSProperties}
              >
                <p className="journey-year font-display text-5xl font-semibold leading-none tracking-[-0.05em] text-accent tabular-nums sm:text-6xl">
                  {m.year}
                </p>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl">
                    {m.title}
                  </h3>
                  <p className="mt-3 max-w-md text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                    {m.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Progress scrubber (horizontal mode only). */}
        <div
          aria-hidden="true"
          className="journey-scrubber absolute inset-x-0 bottom-10 hidden"
        >
          <div className="mx-auto w-full max-w-7xl px-10">
            <div className="relative h-px bg-border-strong">
              <span className="journey-fill absolute inset-0 origin-left bg-accent" />
            </div>
            <ol className="mt-4 flex justify-between text-xs font-medium tabular-nums tracking-[0.12em] text-muted-foreground">
              {milestones.map((m, i) => (
                <li
                  key={m.year}
                  className="journey-tick"
                  style={tickRange(i) as CSSProperties}
                >
                  {m.year}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
