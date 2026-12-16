import Image from "next/image";
import Link from "next/link";
import { CaretRight } from "@phosphor-icons/react/ssr";
import { Enter } from "@/components/motion/enter";
import { Container } from "@/components/ui";
import { PanelLabel } from "@/components/ui/display-type";
import { CtaLink } from "@/components/ui/cta-link";
import { projects } from "@/lib/projects";
import { contactCta } from "@/lib/site";

const years = projects.map((p) => p.year);
const yearRange =
  Math.min(...years) === Math.max(...years)
    ? String(Math.max(...years))
    : `${Math.min(...years)}–${Math.max(...years)}`;

export function WorkHero() {
  // Two identical halves so the -50% marquee keyframe loops seamlessly.
  const strip = [...projects, ...projects];

  return (
    <section className="relative overflow-x-clip bg-background pt-28 sm:pt-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[70vh] bg-radial-glow opacity-80"
      />

      <Container className="relative">
        <Enter
          as="nav"
          aria-label="Breadcrumb"
          y={12}
          duration={0.6}
          className="flex items-center gap-1.5 text-sm text-muted-foreground"
        >
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <CaretRight weight="bold" className="h-3.5 w-3.5 opacity-60" />
          <span className="text-foreground" aria-current="page">
            Work
          </span>
        </Enter>

        <div className="pt-14 lg:pt-16">
          <Enter y={12} duration={0.6} delay={0.05}>
            <PanelLabel>Selected work, {yearRange}</PanelLabel>
          </Enter>

          <h1 className="mt-6 font-display text-[clamp(2.5rem,min(8vw,12.5vh),7.25rem)] font-semibold uppercase leading-[0.95] tracking-[-0.055em] text-foreground">
            <Enter as="span" y={44} duration={1} delay={0.1} className="block">
              Web Design,
            </Enter>{" "}
            <Enter
              as="span"
              y={44}
              duration={1}
              delay={0.18}
              className="block text-stroke"
            >
              Apps &amp; Automation
            </Enter>{" "}
            <Enter
              as="span"
              y={44}
              duration={1}
              delay={0.26}
              className="block text-accent"
            >
              Case Studies
            </Enter>
          </h1>
        </div>

        <div className="mt-10 grid gap-10 border-t border-border-strong pt-7 lg:mt-12 lg:grid-cols-12 lg:gap-8">
          <Enter y={16} duration={0.8} delay={0.34} className="lg:col-span-6">
            <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground lg:text-xl">
              Websites, mobile apps and automation systems we&apos;ve designed,
              built and shipped for cafés, fintech companies, real estate
              agencies, a football club and more. Open any project for the full
              case study.
            </p>
          </Enter>

          <Enter
            y={16}
            duration={0.8}
            delay={0.42}
            className="flex flex-wrap items-center gap-3 self-start lg:col-span-6 lg:justify-end"
          >
            <CtaLink href={contactCta.href} size="lg">
              {contactCta.label}
            </CtaLink>
            <CtaLink href="/pricing" variant="outline" size="lg">
              See pricing
            </CtaLink>
          </Enter>
        </div>
      </Container>

      {/* Screenshot strip: decorative preview of the gallery below. */}
      <div
        aria-hidden="true"
        className="group relative mt-16 overflow-hidden pb-4 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] sm:mt-20"
      >
        <div
          className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none"
          style={{ animationDuration: "70s" }}
        >
          {strip.map((p, i) => (
            <div key={`${p.slug}-${i}`} className="shrink-0 px-2.5 sm:px-3">
              <div className="relative aspect-[16/10] w-[16rem] overflow-hidden rounded-xl border border-border-strong/70 bg-card shadow-soft sm:w-[22rem]">
                <Image
                  src={p.cover.src}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 352px, 256px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
