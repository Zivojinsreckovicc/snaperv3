import { Container } from "@/components/ui";
import { PanelLabel, StrokeLast, pad } from "@/components/ui/display-type";
import { siteConfig } from "@/lib/site";
import type { ServiceFaq } from "@/lib/services-data";

// Exported so the page can feed the same Q&A into FAQPage JSON-LD.
export const servicesFaqs = [
  {
    question: "Which service is right for my business?",
    answer:
      "It depends on your goal. A launch or campaign usually starts with a landing page, a growing business with a full website system, and teams drowning in manual work with automation. Not sure? We'll point you to the right fit on a short call, even if it's smaller than you expected.",
  },
  {
    question: "Can you combine multiple services into one project?",
    answer:
      "Yes, and most clients do. Design, development, branding, automation and ecommerce are built to work as one system. Combining them keeps everything consistent and removes the handoffs that usually slow projects down.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "A landing page is usually 5 to 7 days, a full website system 2 to 3 weeks, and a larger growth or ecommerce build 3 to 6 weeks. We confirm an exact timeline once we understand the scope.",
  },
  {
    question: "Do you work with existing websites or only new builds?",
    answer:
      "Both. We build from scratch when it's the right call, but we also redesign, rebuild and extend existing sites, and add automation on top of tools you already use.",
  },
  {
    question: "What do you mean by custom headless ecommerce?",
    answer:
      "Headless means the storefront your customers see is decoupled from the commerce backend. That gives you a faster, fully custom shopping experience with total design control, while still using a proven platform for products, inventory and payments.",
  },
  {
    question: "Do you offer ongoing support after launch?",
    answer: `Yes. We offer monthly retainers for hosting, updates, optimization and new automations, and we're reachable for questions long after launch. Email ${siteConfig.email} to discuss support.`,
  },
];

type ServicesFaqProps = {
  items?: ServiceFaq[];
  eyebrow?: string;
  heading?: string;
  intro?: string;
};

/**
 * Editorial FAQ for the services pages: sticky heading on the left, large
 * numbered questions on the right. Native <details> keeps answers crawlable
 * and working without JavaScript; open/close animates in CSS where the
 * browser supports it.
 */
export function ServicesFaq({
  items = servicesFaqs,
  eyebrow = "FAQ",
  heading = "Services, answered.",
  intro = "The questions we hear most when businesses are deciding what they actually need.",
}: ServicesFaqProps) {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative w-full bg-background py-24 text-foreground sm:py-32"
    >
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <PanelLabel>{eyebrow}</PanelLabel>
            <h2
              id="faq-heading"
              className="mt-6 text-balance font-display text-[clamp(2.25rem,3.8vw,4rem)] font-semibold uppercase leading-[0.98] tracking-[-0.05em]"
            >
              <StrokeLast text={heading} />
            </h2>
            <p className="mt-6 max-w-sm text-pretty text-base leading-relaxed text-muted-foreground">
              {intro}
            </p>
          </div>
        </div>

        <div className="border-b border-border-strong lg:col-span-7">
          {items.map(({ question, answer }, i) => (
            <details
              key={question}
              className="faq-item group border-t border-border-strong"
            >
              <summary className="flex cursor-pointer list-none items-start gap-5 py-6 sm:gap-8 sm:py-8 [&::-webkit-details-marker]:hidden">
                <span className="mt-1.5 w-6 shrink-0 text-xs tabular-nums text-muted-foreground transition-colors duration-300 group-hover:text-accent group-open:text-accent sm:mt-2">
                  {pad(i + 1)}
                </span>
                <span className="flex-1 text-pretty font-display text-lg font-medium leading-snug tracking-[-0.015em] text-foreground transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-1 sm:text-xl lg:text-2xl">
                  {question}
                </span>
                <span
                  aria-hidden="true"
                  className="relative mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border-strong transition-all duration-500 ease-[var(--ease-expo)] group-hover:border-accent group-open:rotate-45 group-open:border-accent group-open:bg-accent group-open:text-white"
                >
                  <span className="absolute h-px w-3 bg-current" />
                  <span className="absolute h-3 w-px bg-current" />
                </span>
              </summary>
              <p className="max-w-2xl pb-8 pl-11 pr-12 text-pretty text-base leading-relaxed text-muted-foreground sm:pl-14 sm:text-lg">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
