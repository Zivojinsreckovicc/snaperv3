import Link from "next/link";
import { ArrowUpRight, GoogleLogo } from "@phosphor-icons/react/ssr";
import { Container } from "@/components/ui";
import { PanelLabel, StrokeLast } from "@/components/ui/display-type";
import { Rating } from "@/components/ui/rating";
import { AwwwardsMark } from "@/components/ui/awwwards-mark";
import { Reveal } from "@/components/motion/reveal";
import { projectPath, projects } from "@/lib/projects";
import { reviews } from "@/lib/site";

const awarded = projects.find((p) => p.award);

/**
 * Third-party proof for the portfolio: the Google rating and the Awwwards
 * nomination. Only verified figures; no aggregated or invented scores.
 */
export function WorkTrust() {
  return (
    <section
      aria-labelledby="trust-heading"
      className="relative w-full overflow-hidden bg-background py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-radial-glow opacity-60"
      />
      <Container className="relative">
        <Reveal className="max-w-3xl">
          <PanelLabel>Recognition</PanelLabel>
          <h2
            id="trust-heading"
            className="mt-5 text-balance font-display text-[clamp(2.1rem,4.6vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-foreground"
          >
            <StrokeLast text="Rated by clients, judged by designers." />
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 border-t border-border-strong pt-10 md:grid-cols-2">
          {/* Google rating */}
          <Reveal className="h-full">
            <div className="ring-gradient flex h-full flex-col rounded-card p-8 shadow-soft sm:p-10">
              <div className="flex items-center gap-3 text-sm font-medium text-muted-foreground">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-muted/60 text-foreground">
                  <GoogleLogo weight="bold" aria-hidden="true" className="h-5 w-5" />
                </span>
                {reviews.platform} reviews
              </div>
              <div className="mt-8 flex items-end gap-4">
                <span className="font-display text-7xl font-semibold leading-none tracking-[-0.04em] text-foreground sm:text-8xl">
                  {reviews.rating.toFixed(1)}
                </span>
                <Rating
                  value={reviews.rating}
                  size={22}
                  className="mb-2"
                  label={`Rated ${reviews.rating} out of 5 on ${reviews.platform}`}
                />
              </div>
              <p className="mt-5 max-w-sm flex-1 text-pretty text-base leading-relaxed text-muted-foreground">
                Every review clients have left us on {reviews.platform} is five
                stars.
              </p>
              {reviews.profileUrl ? (
                <a
                  href={reviews.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-foreground underline-offset-4 hover:underline"
                >
                  Read our reviews on {reviews.platform}
                  <span className="sr-only"> (opens in a new tab)</span>
                  <ArrowUpRight weight="bold" aria-hidden="true" className="h-4 w-4" />
                </a>
              ) : null}
            </div>
          </Reveal>

          {/* Awwwards nomination */}
          {awarded?.award ? (
            <Reveal delay={0.08} className="h-full">
              <div className="flex h-full flex-col rounded-card border border-border bg-card p-8 shadow-soft sm:p-10">
                <div className="flex items-center gap-3 text-sm font-medium text-muted-foreground">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground text-background">
                    <AwwwardsMark className="h-auto w-5" />
                  </span>
                  Awwwards
                </div>
                <p className="mt-8 font-display text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-foreground sm:text-5xl">
                  Nominee
                </p>
                <p className="mt-5 max-w-sm flex-1 text-pretty text-base leading-relaxed text-muted-foreground">
                  Our website for {awarded.title} is an Awwwards nominee.
                  Awwwards recognises web design and development, judged by an
                  international jury.
                </p>
                <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
                  <Link
                    href={projectPath(awarded.slug)}
                    className="inline-flex items-center gap-2 text-foreground underline-offset-4 hover:underline"
                  >
                    {awarded.title} case study
                    <ArrowUpRight weight="bold" aria-hidden="true" className="h-4 w-4" />
                  </Link>
                  <a
                    href={awarded.award.href}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-2 text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                  >
                    See the nomination
                    <span className="sr-only"> on Awwwards (opens in a new tab)</span>
                    <ArrowUpRight weight="bold" aria-hidden="true" className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </Reveal>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
