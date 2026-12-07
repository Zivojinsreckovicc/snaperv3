import { Globe } from "@phosphor-icons/react/ssr";
import { Container, Eyebrow, GradientText } from "@/components/ui";
import { CtaLink } from "@/components/ui/cta-link";
import { HeroVideo } from "@/components/visuals/hero-video";
import { contactCta } from "@/lib/site";
import { Enter } from "@/components/motion/enter";

const VIDEO_SRC = "/hero-background.webm";
const VIDEO_POSTER = "/hero-background-poster.webp";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-background">
      {/* Background video. Every layer on top is a static CSS gradient that
          resolves to the page background, so the edges dissolve into the
          page (and into the next section) in both themes. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <HeroVideo src={VIDEO_SRC} poster={VIDEO_POSTER} />
        {/* Vignette: darkens the frame edges toward the page color. */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_75%_at_50%_45%,transparent_45%,color-mix(in_oklab,var(--color-background)_85%,transparent)_100%)]" />
        {/* Soft scrim behind the copy so it reads over the bright horizon. */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_35%_at_50%_48%,color-mix(in_oklab,var(--color-background)_55%,transparent),transparent)]" />
        {/* Top fade under the header. */}
        <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--color-background)_70%,transparent),transparent)]" />
        {/* Bottom fade: reaches the solid page color, so there is no seam. */}
        <div className="absolute inset-x-0 bottom-0 h-[38%] bg-[linear-gradient(to_bottom,transparent,color-mix(in_oklab,var(--color-background)_60%,transparent)_55%,var(--color-background))]" />
      </div>

      <Container className="flex min-h-[100dvh] flex-col items-center justify-center pb-32 pt-32 text-center">
        <Enter y={24}>
          <Eyebrow>Websites and automation built to grow your business.</Eyebrow>
        </Enter>

        <Enter
          as="h1"
          y={24}
          delay={0.08}
          className="mt-6 max-w-4xl font-display text-[clamp(2.6rem,6vw,4.5rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-balance text-foreground"
        >
          Web Design &amp; AI Automation for{" "}
          <GradientText>Growing Businesses</GradientText>
        </Enter>

        <Enter
          as="p"
          y={24}
          delay={0.16}
          className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground"
        >
          We design conversion-focused sites and automation systems that bring
          in more leads and cut the busywork that slows you down.
        </Enter>

        <Enter
          y={24}
          delay={0.24}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <CtaLink href={contactCta.href} size="lg">
            {contactCta.label}
          </CtaLink>
          <CtaLink href="/#services" variant="outline" size="lg">
            Explore services
          </CtaLink>
        </Enter>

        <Enter
          y={24}
          delay={0.32}
          className="mt-9 flex items-center justify-center gap-3 text-sm text-muted-foreground"
        >
          <Globe weight="light" className="h-5 w-5 text-accent" />
          <span>
            Trusted by businesses in{" "}
            <span className="font-medium text-foreground">12+ countries</span>
          </span>
        </Enter>
      </Container>
    </section>
  );
}
