import { Container } from "@/components/ui";
import { CtaLink } from "@/components/ui/cta-link";
import { HeroVideo } from "@/components/visuals/hero-video";
import { contactCta } from "@/lib/site";
import { Enter } from "@/components/motion/enter";

const VIDEO_SRC = "/hero-background.webm";
const VIDEO_POSTER = "/hero-background-poster.webp";

/**
 * Home hero, laid out like a film title card: the headline floats in the
 * dark sky, the figure on the dune stays clear in the middle, and the
 * subtext + CTAs form a baseline row at the bottom. Hierarchy comes from
 * weight and color (bright lead, muted tail), not a gradient.
 */
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-background">
      {/* Every layer over the video is a static CSS gradient that resolves
          to the page background, so the edges dissolve in both themes. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <HeroVideo src={VIDEO_SRC} poster={VIDEO_POSTER} className="object-[50%_70%]" />
        {/* Left-weighted scrim: carries the headline without dimming the figure. */}
        <div className="absolute inset-0 bg-[linear-gradient(100deg,color-mix(in_oklab,var(--color-background)_70%,transparent)_0%,transparent_55%)]" />
        {/* Top fade under the header. */}
        <div className="absolute inset-x-0 top-0 h-48 bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--color-background)_75%,transparent),transparent)]" />
        {/* Bottom fade reaches the solid page color: no seam into Stats. */}
        <div className="absolute inset-x-0 bottom-0 h-[42%] bg-[linear-gradient(to_bottom,transparent,color-mix(in_oklab,var(--color-background)_70%,transparent)_50%,var(--color-background))]" />
      </div>

      <Container className="flex min-h-[100dvh] flex-col pb-10 pt-32 sm:pt-36 lg:pb-14">
        {/* The headline centers in the space above the baseline row, held
            slightly high so it stays in the sky, above the horizon. */}
        <div className="flex flex-1 items-center pb-10 lg:pb-[8vh]">
          <Enter
            as="h1"
            y={24}
            delay={0.08}
            className="font-display text-[clamp(2.5rem,5.2vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
          >
            <span className="block text-foreground">Web Design &amp; AI Automation</span>{" "}
            <span className="block text-muted-foreground">for growing businesses.</span>
          </Enter>
        </div>

        <Enter
          y={24}
          delay={0.2}
          className="grid gap-8 border-t border-foreground/15 pt-8 md:grid-cols-[minmax(0,28rem)_auto] md:items-end md:justify-between"
        >
          <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            We design conversion-focused sites and automation systems that bring
            in more leads and cut the busywork that slows you down.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CtaLink href={contactCta.href} size="lg">
              {contactCta.label}
            </CtaLink>
            <CtaLink href="/#services" variant="outline" size="lg">
              Explore services
            </CtaLink>
          </div>
        </Enter>
      </Container>
    </section>
  );
}
