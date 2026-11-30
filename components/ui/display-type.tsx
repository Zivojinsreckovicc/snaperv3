import { cn } from "@/lib/utils";

/**
 * Shared typographic pieces for the stacked-panel pages. All colors are
 * tone-relative (see `.tone-*` in globals.css), so they work on the page
 * canvas and inside base, inverse and accent panels alike.
 */

/** Zero-padded index, e.g. 3 -> "03". */
export function pad(n: number) {
  return String(n).padStart(2, "0");
}

/** Renders text with its final word outlined: "Built to do the heavy *lifting.*" */
export function StrokeLast({ text }: { text: string }) {
  const i = text.lastIndexOf(" ");
  if (i === -1) return <span className="text-stroke">{text}</span>;
  return (
    <>
      {text.slice(0, i)} <span className="text-stroke">{text.slice(i + 1)}</span>
    </>
  );
}

/** Small uppercase label with a square accent marker. */
export function PanelLabel({
  children,
  className,
  as: Tag = "p",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "p" | "span" | "h2" | "h3";
  id?: string;
}) {
  return (
    <Tag
      id={id}
      className={cn(
        "flex items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-tone-muted sm:text-xs",
        className
      )}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-tone-accent" />
      <span>{children}</span>
    </Tag>
  );
}

/** "02 / 05" plus a segmented progress bar. Purely decorative. */
export function IndexCounter({
  current,
  total,
  className,
}: {
  current: number;
  total: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex items-center gap-3 text-xs font-medium tabular-nums tracking-[0.12em] text-tone-muted",
        className
      )}
    >
      <span>
        <span className="text-tone-fg">{pad(current)}</span> / {pad(total)}
      </span>
      <span className="flex gap-1">
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className={cn(
              "h-[3px] w-4 rounded-full",
              i + 1 === current ? "bg-tone-accent" : "bg-tone-rule"
            )}
          />
        ))}
      </span>
    </span>
  );
}

/** Huge outlined numeral used as typographic texture behind a panel. */
export function GiantNumeral({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "text-stroke pointer-events-none absolute select-none font-semibold leading-none tracking-[-0.07em] [--stroke-c:var(--tone-rule)] [--stroke-w:1px]",
        className
      )}
    >
      {children}
    </span>
  );
}
