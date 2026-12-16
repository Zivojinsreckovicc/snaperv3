import { CtaLink } from "@/components/ui/cta-link";
import { Reveal } from "@/components/motion/reveal";
import { contactCta } from "@/lib/site";
import { cn } from "@/lib/utils";

type CtaStripProps = {
  title: string;
  text?: string;
  /** Defaults to the site-wide "Start a project" link. */
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  className?: string;
};

/**
 * A closing call to action between sections: one large line of copy on the
 * left, the actions on the right, separated from the content above by a rule.
 */
export function CtaStrip({
  title,
  text = "Tell us what you're working on. We'll reply within one business day with clear next steps.",
  primary = contactCta,
  secondary,
  className,
}: CtaStripProps) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-8 border-t border-border-strong pt-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12",
        className
      )}
    >
      <div>
        <p className="text-balance font-display text-[clamp(1.75rem,3.4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-foreground">
          {title}
        </p>
        <p className="mt-4 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground">
          {text}
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-3">
        <CtaLink href={primary.href} size="lg">
          {primary.label}
        </CtaLink>
        {secondary ? (
          <CtaLink href={secondary.href} variant="outline" size="lg">
            {secondary.label}
          </CtaLink>
        ) : null}
      </div>
    </Reveal>
  );
}
