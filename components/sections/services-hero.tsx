import Link from "next/link";
import { ArrowDown, CaretRight } from "@phosphor-icons/react/ssr";
import { Enter } from "@/components/motion/enter";
import { Container } from "@/components/ui";
import { PanelLabel, pad } from "@/components/ui/display-type";

/** Hero index, each entry jumping to its panel in the stack below. */
const offerings = [
  { label: "Web Development", id: "web-development" },
  { label: "AI Automation", id: "ai-automation" },
  { label: "Brand & Creative", id: "branding" },
  { label: "Landing Pages", id: "landing-pages" },
  { label: "Headless Ecommerce", id: "ecommerce" },
];

export function ServicesHero() {
  return (
    <section className="relative flex min-h-svh flex-col overflow-x-clip bg-background pb-8 pt-28 sm:pt-32 lg:pb-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[70vh] bg-radial-glow opacity-80"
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
          <span className="text-foreground">Services</span>
        </Enter>

        <div className="mt-auto pt-16 lg:pt-10">
          <Enter y={12} duration={0.6} delay={0.05}>
            <PanelLabel>
              Everything you need to grow online, under one roof.
            </PanelLabel>
          </Enter>

          <h1 className="mt-6 font-display text-[clamp(2.5rem,min(8vw,12.5vh),7.25rem)] font-semibold uppercase leading-[0.95] tracking-[-0.055em] text-foreground">
            <Enter as="span" y={44} duration={1} delay={0.1} className="block">
              Web Development,
            </Enter>{" "}
            <Enter
              as="span"
              y={44}
              duration={1}
              delay={0.18}
              className="block text-stroke"
            >
              AI Automation &amp;
            </Enter>{" "}
            <Enter
              as="span"
              y={44}
              duration={1}
              delay={0.26}
              className="block text-accent"
            >
              Digital Services
            </Enter>
          </h1>
        </div>

        <div className="mt-10 grid gap-10 border-t border-border-strong pt-7 lg:mt-12 lg:grid-cols-12 lg:gap-8">
          <Enter
            y={16}
            duration={0.8}
            delay={0.34}
            className="lg:col-span-6"
          >
            <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground lg:text-xl">
              From the first pixel to the systems running quietly in the
              background, we design, build and automate the digital foundation
              your business runs on. One focused partner, the whole stack.
            </p>
          </Enter>

          <Enter
            as="ol"
            y={16}
            duration={0.8}
            delay={0.42}
            className="lg:col-span-5 lg:col-start-8"
          >
            {offerings.map((o, i) => (
              <li key={o.id} className="border-b border-border last:border-b-0">
                <a
                  href={`#${o.id}`}
                  className="group flex items-center gap-4 py-2.5 text-sm text-foreground transition-colors hover:text-accent sm:text-base"
                >
                  <span className="w-6 text-xs tabular-nums text-muted-foreground">
                    {pad(i + 1)}
                  </span>
                  <span className="flex-1 font-medium transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-1.5">
                    {o.label}
                  </span>
                  <ArrowDown
                    weight="bold"
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-muted-foreground transition-all duration-300 group-hover:translate-y-0.5 group-hover:text-accent"
                  />
                </a>
              </li>
            ))}
          </Enter>
        </div>
      </Container>
    </section>
  );
}
