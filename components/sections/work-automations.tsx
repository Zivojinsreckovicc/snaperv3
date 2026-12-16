import {
  ArrowRight,
  ChatCircleDots,
  EnvelopeSimple,
  Funnel,
  ShareNetwork,
  TreeStructure,
} from "@phosphor-icons/react/ssr";
import type { Icon } from "@phosphor-icons/react";
import { Container } from "@/components/ui";
import { CtaLink } from "@/components/ui/cta-link";
import { PanelLabel, StrokeLast, pad } from "@/components/ui/display-type";
import { Reveal } from "@/components/motion/reveal";
import { contactCta } from "@/lib/site";
import { cn } from "@/lib/utils";

type Automation = {
  icon: Icon;
  title: string;
  description: string;
  /** Simplified trigger → step → outcome chain shown as chips. */
  flow: string[];
  /** Bento span on large screens (out of 6 columns). */
  span: string;
};

const automations: Automation[] = [
  {
    icon: ShareNetwork,
    title: "Social posting automations",
    description:
      "X threads and LinkedIn posts drafted, scheduled and published from one content source, so the feed keeps moving without someone copy-pasting every post.",
    flow: ["Content source", "Draft & schedule", "X · LinkedIn"],
    span: "lg:col-span-3",
  },
  {
    icon: TreeStructure,
    title: "Workflow automations with Notion and CRMs",
    description:
      "Tasks, deals and client records kept in sync between Notion and the CRM platforms our clients already use, instead of living in three places.",
    flow: ["Form or event", "Notion", "CRM"],
    span: "lg:col-span-3",
  },
  {
    icon: EnvelopeSimple,
    title: "Email marketing automations",
    description:
      "Mailchimp and other email platforms wired to sign-ups and tags, so the right sequence starts on its own.",
    flow: ["Sign-up", "Segment", "Mailchimp"],
    span: "lg:col-span-2",
  },
  {
    icon: Funnel,
    title: "Lead capture and nurturing",
    description:
      "Leads captured from forms and campaigns, routed to the right person and followed up automatically.",
    flow: ["Capture", "Route", "Follow up"],
    span: "lg:col-span-2",
  },
  {
    icon: ChatCircleDots,
    title: "AI chatbots",
    description:
      "Chatbots built on no-code platforms, then integrated into custom-coded websites and platforms instead of sitting in a generic widget.",
    flow: ["No-code bot", "Integration", "Custom site"],
    span: "lg:col-span-2",
  },
];

/**
 * The automation side of the portfolio: systems that run inside clients'
 * tools rather than on a public URL, so they get a capability grid instead
 * of screenshots.
 */
export function WorkAutomations() {
  return (
    <section
      id="automations"
      aria-labelledby="automations-heading"
      className="relative w-full overflow-hidden bg-background py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-8">
            <PanelLabel>Automations</PanelLabel>
            <h2
              id="automations-heading"
              className="mt-5 text-balance font-display text-[clamp(2.1rem,4.6vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-foreground"
            >
              <StrokeLast text="Systems that run behind the scenes." />
            </h2>
          </div>
          <p className="max-w-sm text-pretty text-base leading-relaxed text-muted-foreground lg:col-span-4 lg:justify-self-end">
            Not everything we build has a homepage. These automations run inside
            our clients&apos; tools, posting content, moving data and following
            up with leads.
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-4 border-t border-border-strong pt-10 sm:gap-5 lg:grid-cols-6">
          {automations.map((a, i) => {
            const IconCmp = a.icon;
            return (
              <li key={a.title} className={cn("h-full", a.span)}>
                <Reveal delay={0.05 * i} className="h-full">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-card p-6 shadow-soft transition-colors duration-300 hover:border-accent/40 sm:p-7">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                    />
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                        <IconCmp
                          weight="duotone"
                          aria-hidden="true"
                          className="h-5 w-5"
                        />
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-xs font-medium tabular-nums text-muted-foreground"
                      >
                        {pad(i + 1)}
                      </span>
                    </div>
                    <h3 className="mt-6 text-lg font-semibold tracking-tight text-foreground">
                      {a.title}
                    </h3>
                    <p className="mt-2 flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">
                      {a.description}
                    </p>
                    <p className="mt-6 flex flex-wrap items-center gap-1.5 text-[11px] font-medium">
                      {a.flow.map((step, j) => (
                        <span key={step} className="inline-flex items-center gap-1.5">
                          {j > 0 ? (
                            <ArrowRight
                              aria-hidden="true"
                              weight="bold"
                              className="h-3 w-3 text-accent"
                            />
                          ) : null}
                          <span className="rounded-pill border border-border bg-muted/60 px-2.5 py-1 text-muted-foreground">
                            {step}
                          </span>
                        </span>
                      ))}
                    </p>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <Reveal className="mt-10 flex flex-wrap gap-3">
          <CtaLink href={contactCta.href}>Automate a workflow</CtaLink>
          <CtaLink href="/services/ai-automation" variant="outline">
            Explore AI automation services
          </CtaLink>
        </Reveal>
      </Container>
    </section>
  );
}
