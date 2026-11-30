import { Fragment, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

type ScrollLitProps = {
  text: string;
  className?: string;
  /** `cover` % of the paragraph's view timeline where the first word starts. */
  from?: number;
  /** `cover` % where the last word is fully lit. */
  to?: number;
};

/**
 * Paragraph whose words light up in reading order as it scrolls toward the
 * middle of the screen. Pure CSS (scroll-driven animations, see `.scroll-lit`
 * in globals.css): no JavaScript, and browsers without support, phones and
 * reduced-motion visitors simply see the text at full strength. The DOM text
 * is unchanged, so it stays fully crawlable.
 */
export function ScrollLit({ text, className, from = 6, to = 46 }: ScrollLitProps) {
  const words = text.split(/\s+/).filter(Boolean);
  const n = words.length;
  const span = to - from;
  // Each word fades over roughly four words' worth of scroll, which reads
  // as a soft wave rather than a hard cursor.
  const tail = Math.max(span / n, 1) * 4;

  return (
    <p className={cn("scroll-lit", className)}>
      {words.map((word, i) => {
        const ws = from + (span * i) / n;
        const we = Math.min(to, ws + tail);
        return (
          <Fragment key={i}>
            {i > 0 ? " " : null}
            <span
              className="scroll-lit-word"
              style={
                {
                  "--ws": `${ws.toFixed(2)}%`,
                  "--we": `${we.toFixed(2)}%`,
                } as CSSProperties
              }
            >
              {word}
            </span>
          </Fragment>
        );
      })}
    </p>
  );
}
