"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import { revealVariants, useScrollReveal } from "./use-scroll-reveal";

type RevealProps = {
  /** Seconds of delay, e.g. for staggering a list by index * 0.06. */
  delay?: number;
  /** Travel distance in px for the desktop entrance. */
  y?: number;
} & HTMLMotionProps<"div">;

/**
 * Scroll entrance that lifts content without changing its visibility.
 * Copy stays readable even if observer callbacks or animation frames stall.
 */
export function Reveal({ delay = 0, y = 24, children, ...props }: RevealProps) {
  const { ref, initial, animate } = useScrollReveal<HTMLDivElement>(0.25);

  return (
    <motion.div
      ref={ref}
      variants={revealVariants(
        { y },
        { y: 0 },
        { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }
      )}
      initial={initial}
      animate={animate}
      {...props}
    >
      {children}
    </motion.div>
  );
}
