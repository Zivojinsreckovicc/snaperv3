import Link from "next/link";
import { CaretRight } from "@phosphor-icons/react/ssr";
import { Enter } from "@/components/motion/enter";
import { ScrollLit } from "@/components/motion/scroll-lit";
import { Container } from "@/components/ui";
import { siteConfig } from "@/lib/site";

/** Title card: the agency named small, the promise told large. */
export function AboutHero() {
  return (
    <section className="relative flex min-h-svh flex-col overflow-hidden bg-background pb-8 pt-28 sm:pt-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-70 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_50%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[60vh] w-[85vw] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-accent)_24%,transparent),transparent)]"
      />

      <Container className="relative flex flex-1 flex-col">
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
          <span className="text-foreground">About</span>
        </Enter>

        <div className="flex flex-1 flex-col items-center justify-center py-16 text-center">
          <Enter y={12} duration={0.7} delay={0.05}>
            <h1 className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground sm:text-base">
              A Web Development &amp; AI Automation Agency
            </h1>
          </Enter>
          <Enter y={32} duration={1.1} delay={0.15}>
            <p className="mt-8 text-balance font-display text-[clamp(2.75rem,min(7.6vw,13vh),8rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-foreground">
              We make it like it&apos;s ours,{" "}
              <span className="text-gradient">because we care.</span>
            </p>
          </Enter>
        </div>

        <Enter
          y={12}
          duration={0.8}
          delay={0.4}
          className="grid grid-cols-3 items-end text-[0.68rem] font-medium uppercase tracking-[0.2em] text-muted-foreground sm:text-xs"
        >
          <span>{siteConfig.location}</span>
          <span
            aria-hidden="true"
            className="relative mx-auto h-12 w-px overflow-hidden bg-border-strong"
          >
            <span className="absolute inset-x-0 top-0 h-1/3 animate-[scroll-cue_2.4s_var(--ease-out-quart)_infinite] bg-accent" />
          </span>
          <span className="text-right">Est. 2021</span>
        </Enter>
      </Container>
    </section>
  );
}

/** The hero's story paragraph, set large so it reads like a prologue. */
export function AboutPrologue() {
  return (
    <section className="relative bg-background py-24 sm:py-32 lg:py-40">
      <Container size="lg">
        <ScrollLit
          text="We're a small team, but we move fast and stay sharp. Every project feels personal, like we're building it for ourselves. No templates. No shortcuts. We take time to understand your story, choose solutions that make sense, and build something that doesn't just look good, but actually works. Our goal? To represent you the way you truly deserve."
          className="text-pretty font-display text-[clamp(1.5rem,3vw,2.85rem)] font-medium leading-[1.28] tracking-[-0.025em] text-foreground lg:indent-[16%]"
        />
      </Container>
    </section>
  );
}
