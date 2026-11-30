import { Phone } from "@phosphor-icons/react/ssr";
import { Container } from "@/components/ui";
import { CtaLink } from "@/components/ui/cta-link";
import { contactCta, siteConfig } from "@/lib/site";
import { ChapterMark } from "./about-chapter";

/** Chapter 05: the story's closing line, handed over to the reader. */
export function AboutCta() {
  return (
    <section
      id="lets-talk"
      aria-labelledby="lets-talk-heading"
      className="relative overflow-hidden bg-background py-28 sm:py-36 lg:py-44"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_55%_60%_at_50%_45%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[90%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-accent)_22%,transparent),transparent)]"
      />

      <Container className="relative flex flex-col items-center text-center">
        <ChapterMark id="lets-talk" />
        <h2
          id="lets-talk-heading"
          className="mt-8 max-w-5xl text-balance font-display text-[clamp(2.75rem,7vw,7.5rem)] font-semibold leading-[0.96] tracking-[-0.05em] text-foreground"
        >
          Ready to build <span className="text-gradient">something great?</span>
        </h2>
        <div className="mt-8 max-w-2xl space-y-3 text-pretty text-lg leading-relaxed text-muted-foreground">
          <p>
            We&apos;re not for everyone. But if you want a website that actually
            drives results, built by people who care about your success as much
            as you do, let&apos;s talk.
          </p>
          <p>
            No pressure, no sales pitch. Just an honest conversation about what
            you&apos;re trying to achieve and how we can help you get there.
          </p>
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-6">
          <CtaLink href={contactCta.href} size="lg">
            {contactCta.label}
          </CtaLink>
          <span className="text-sm text-muted-foreground">or</span>
          <a
            href={siteConfig.phoneHref}
            className="group inline-flex items-center gap-2.5 text-left text-sm font-medium text-foreground transition-colors hover:text-accent"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-accent transition-transform duration-300 group-hover:scale-110">
              <Phone weight="fill" className="h-4 w-4" />
            </span>
            <span>
              <span className="block text-xs text-muted-foreground">
                Prefer to talk?
              </span>
              Call us: {siteConfig.phone}
            </span>
          </a>
        </div>
      </Container>
    </section>
  );
}
