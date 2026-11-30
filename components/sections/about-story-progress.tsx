"use client";

import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/components/hooks/use-media-query";
import { pad } from "@/components/ui/display-type";
import { cn } from "@/lib/utils";

type Chapter = { id: string; label: string };

/**
 * Reading indicator for the About story: a small glass pill, bottom-left on
 * desktop, naming the chapter you're in with a progress line through the
 * whole story. Appears only while a chapter is under the reading line.
 * Decorative: every chapter already has its own visible heading.
 */
export function StoryProgress({ chapters }: { chapters: readonly Chapter[] }) {
  const enabled = useMediaQuery("(min-width: 1024px)");
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const barRef = useRef<HTMLSpanElement>(null);
  const ids = chapters.map((c) => c.id).join(",");

  useEffect(() => {
    if (!enabled) return;
    const els = ids
      .split(",")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (els.length === 0) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.5;
      const start = els[0].getBoundingClientRect().top;
      const end = els[els.length - 1].getBoundingClientRect().bottom;

      let idx = 0;
      els.forEach((el, i) => {
        if (el.getBoundingClientRect().top <= line) idx = i;
      });
      // Same-value updates bail out, so this only re-renders on change.
      setActive(idx);
      setVisible(start <= line && end >= line);

      const p = Math.min(Math.max((line - start) / (end - start), 0), 1);
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [enabled, ids]);

  if (!enabled) return null;
  const chapter = chapters[active];

  return (
    <div
      aria-hidden="true"
      className={cn(
        "liquid-glass fixed bottom-6 left-6 z-40 flex items-center gap-4 rounded-full border border-border/70 py-3 pl-5 pr-5 transition-all duration-500 ease-[var(--ease-expo)] print:hidden",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      )}
    >
      <span className="text-xs font-medium tabular-nums tracking-[0.12em] text-muted-foreground">
        <span className="text-accent">{pad(active + 1)}</span> /{" "}
        {pad(chapters.length)}
      </span>
      <span
        key={chapter.id}
        className="animate-enter text-xs font-medium uppercase tracking-[0.18em] text-foreground [--enter-y:6px]"
      >
        {chapter.label}
      </span>
      <span className="relative h-[2px] w-16 overflow-hidden rounded-full bg-border-strong">
        <span
          ref={barRef}
          className="absolute inset-0 origin-left bg-accent"
          style={{ transform: "scaleX(0)" }}
        />
      </span>
    </div>
  );
}
