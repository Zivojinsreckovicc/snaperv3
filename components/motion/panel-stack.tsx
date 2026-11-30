"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useMediaQuery } from "@/components/hooks/use-media-query";
import { cn } from "@/lib/utils";

/**
 * Stacking is a desktop treatment. Phones, tablets in portrait and
 * reduced-motion visitors get the same panels in a plain vertical flow.
 */
const STACK_QUERY =
  "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

type StackConfig = { enabled: boolean; top: number; step: number };

const StackContext = createContext<StackConfig>({
  enabled: false,
  top: 0,
  step: 0,
});

type PanelStackProps = {
  /** Px from the viewport top where level-0 items pin. */
  top?: number;
  /** Extra px per level, so covered panels leave a visible edge. */
  step?: number;
  className?: string;
  children: React.ReactNode;
};

/**
 * Container for sticky stacked panels. Every PanelStackItem inside pins as it
 * reaches the top, the next one slides over it, and the covered one scales
 * back and dims. Items share this element as their sticky containing block,
 * so the whole stack releases together once its last item has arrived.
 */
export function PanelStack({
  top = 96,
  step = 14,
  className,
  children,
}: PanelStackProps) {
  const enabled = useMediaQuery(STACK_QUERY);
  return (
    <div className={cn("relative", className)}>
      <StackContext.Provider value={{ enabled, top, step }}>
        {children}
      </StackContext.Provider>
    </div>
  );
}

type PanelStackItemProps = {
  /** Depth in the stack; each level pins `step` px lower. */
  level?: number;
  /** Pin offset override in px (e.g. 0 for a full-bleed hero). */
  pinTop?: number;
  /** Anchor id, positioned so a hash link lands on the pinned panel. */
  anchorId?: string;
  /** Scale + dim when the next item covers this one. */
  recede?: boolean;
  /** Scale reached once fully covered. */
  depth?: number;
  /** Scroll distance (CSS length) this item stays alone before the next
   *  arrives. Only applied while stacking, so the plain flow stays tight. */
  travel?: string;
  /** Wrapper classes (gutters, gaps). */
  className?: string;
  /** Receding layer classes; match the panel radius so the dim clips. */
  innerClassName?: string;
  style?: CSSProperties;
  children: React.ReactNode;
};

export function PanelStackItem({
  level = 0,
  pinTop,
  anchorId,
  recede = true,
  depth = 0.94,
  travel,
  className,
  innerClassName,
  style,
  children,
}: PanelStackItemProps) {
  const { enabled, top: baseTop, step } = useContext(StackContext);
  const top = pinTop ?? baseTop + level * step;

  const itemRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const [pin, setPin] = useState(top);

  // A panel taller than the space below its pin line sticks by its bottom
  // edge instead, so it is read in full before anything slides over it.
  useEffect(() => {
    if (!enabled) return;
    const el = itemRef.current;
    if (!el) return;
    const measure = () => {
      const h = el.offsetHeight;
      const room = window.innerHeight;
      setPin(h + top <= room ? top : room - h);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [enabled, top]);

  // Progress of the *next* item covering this one: the end marker sits where
  // this item ends in normal flow, which is where the next one begins.
  const { scrollYProgress } = useScroll({
    target: endRef,
    offset: ["start end", "start start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, depth]);
  const shade = useTransform(scrollYProgress, [0, 1], [0, 0.62]);
  const active = enabled && recede;

  return (
    <>
      {anchorId ? (
        <div
          id={anchorId}
          aria-hidden="true"
          style={{ scrollMarginTop: top }}
        />
      ) : null}
      <div
        ref={itemRef}
        className={cn(enabled && "sticky", className)}
        style={{
          ...style,
          ...(enabled ? { top: pin } : null),
          ...(enabled && travel ? { paddingBottom: travel } : null),
        }}
      >
        <motion.div
          style={active ? { scale, transformOrigin: "50% 0%" } : undefined}
          className={cn("relative", innerClassName)}
        >
          {children}
          {active ? (
            <motion.div
              aria-hidden="true"
              style={{ opacity: shade }}
              className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] bg-background"
            />
          ) : null}
        </motion.div>
      </div>
      <div ref={endRef} aria-hidden="true" />
    </>
  );
}
