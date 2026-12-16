"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import { revealVariants, useScrollReveal } from "./use-scroll-reveal";

type MediaRevealProps = {
  /** Corner radius in px, matched to the media's rounded corners. */
  radius?: number;
  delay?: number;
} & HTMLMotionProps<"div">;

/**
 * Opens a media block from a slightly inset clip as it scrolls in. Built on
 * useScrollReveal, so server HTML is never hidden and phones, touch devices
 * and reduced-motion visitors get the final state.
 */
export function MediaReveal({
  radius = 24,
  delay = 0,
  children,
  ...props
}: MediaRevealProps) {
  const { ref, initial, animate } = useScrollReveal<HTMLDivElement>(0.2);

  return (
    <motion.div
      ref={ref}
      variants={revealVariants(
        { clipPath: `inset(7% 7% 7% 7% round ${radius}px)` },
        { clipPath: `inset(0% 0% 0% 0% round ${radius}px)` },
        { duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }
      )}
      initial={initial}
      animate={animate}
      {...props}
    >
      {children}
    </motion.div>
  );
}
