"use client";

import { useEffect, useRef } from "react";

/**
 * Soft light that follows the pointer across its parent (which must be
 * positioned). Styles live in `.spotlight`; pointer position is written to
 * CSS variables directly, so moving the mouse never re-renders React.
 * Fine pointers only.
 */
export function Spotlight() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const spot = ref.current;
    const host = spot?.parentElement;
    if (!spot || !host) return;
    if (
      !window.matchMedia(
        "(pointer: fine) and (prefers-reduced-motion: no-preference)"
      ).matches
    ) {
      return;
    }

    let frame = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = host.getBoundingClientRect();
        spot.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
        spot.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
        spot.style.opacity = "1";
      });
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      spot.style.opacity = "0";
    };

    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <span ref={ref} aria-hidden="true" className="spotlight" />;
}
