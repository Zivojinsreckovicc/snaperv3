import { Fragment } from "react";
import Link from "next/link";
import { ArrowRight, CaretRight } from "@phosphor-icons/react/ssr";
import { Enter } from "@/components/motion/enter";
import { Container } from "@/components/ui";
import { CtaLink } from "@/components/ui/cta-link";
import {
  GiantNumeral,
  IndexCounter,
  PanelLabel,
} from "@/components/ui/display-type";
import { contactCta } from "@/lib/site";
import type { ServiceContent } from "@/lib/services-data";
import { cn } from "@/lib/utils";

export function ServiceDetailHero({
  service,
  index,
  total,
}: {
  service: ServiceContent;
  /** Zero-based position among all services. */
  index: number;
  total: number;
}) {
  const words = service.seoHeading.split(" ");

  return (
    <section className="relative flex min-h-svh flex-col overflow-x-clip bg-background pb-8 pt-28 sm:pt-32 lg:pb-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[70vh] bg-radial-glow opacity-80"
      />
      <GiantNumeral className="right-[-0.06em] top-[18%] hidden text-[clamp(14rem,36vw,36rem)] opacity-70 lg:block">
        {service.num}
      </GiantNumeral>

      <Container className="relative flex flex-1 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Enter
            as="nav"
            aria-label="Breadcrumb"
            y={12}
            duration={0.6}
            className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground"
          >
            <Link href="/" className="transition-colors hover:text-foreground">
              Home
            </Link>
            <CaretRight weight="bold" className="h-3.5 w-3.5 opacity-60" />
            <Link
              href="/services"
              className="transition-colors hover:text-foreground"
            >
              Services
            </Link>
            <CaretRight weight="bold" className="h-3.5 w-3.5 opacity-60" />
            <span className="text-foreground">{service.kicker}</span>
          </Enter>
          <Enter y={12} duration={0.6} delay={0.05} className="hidden sm:block">
            <IndexCounter current={index + 1} total={total} />
          </Enter>
        </div>

        <div className="mt-auto pt-16 lg:pt-10">
          <Enter y={12} duration={0.6} delay={0.05}>
            <PanelLabel>{service.title}</PanelLabel>
          </Enter>

          <h1 className="mt-6 max-w-[15ch] text-balance font-display text-[clamp(2.3rem,min(7.4vw,12.5vh),7.75rem)] font-semibold uppercase leading-[0.94] tracking-[-0.055em] text-foreground">
            {words.map((word, i) => (
              <Fragment key={`${word}-${i}`}>
                {i > 0 ? " " : null}
                <Enter
                  as="span"
                  y={44}
                  duration={1}
                  delay={0.1 + i * 0.06}
                  className={cn(
                    "inline-block",
                    word === "&" && "text-accent",
                    i === words.length - 1 && "text-stroke"
                  )}
                >
                  {word}
                </Enter>
              </Fragment>
            ))}
          </h1>
        </div>

        <div className="mt-10 grid gap-8 border-t border-border-strong pt-7 lg:mt-12 lg:grid-cols-12 lg:items-end lg:gap-8">
          <Enter
            y={16}
            duration={0.8}
            delay={0.4}
            className="lg:col-span-6"
          >
            <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground lg:text-xl">
              {service.intro}
            </p>
          </Enter>

          <Enter
            y={16}
            duration={0.8}
            delay={0.48}
            className="flex flex-col items-start gap-6 lg:col-span-6 lg:items-end"
          >
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
              <CtaLink href={contactCta.href} size="lg">
                {contactCta.label}
              </CtaLink>
              <Link
                href="/pricing"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                See pricing
                <ArrowRight
                  weight="bold"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
            <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-muted-foreground sm:text-xs">
              {service.tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Enter>
        </div>
      </Container>
    </section>
  );
}
