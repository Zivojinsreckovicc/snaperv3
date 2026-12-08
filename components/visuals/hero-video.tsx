"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Looping, muted hero background. The poster (the video's first frame) paints
 * immediately; the video plays only while the hero is on screen and never
 * under reduced motion or Data Saver, where the poster simply stays.
 * Light mode inverts the night scene into a pale one, hues kept.
 */
export function HeroVideo({
  src,
  poster,
  className,
}: {
  src: string;
  poster: string;
  /** Extra classes, e.g. an object-position for framed crops. */
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const saveData = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection?.saveData;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (saveData) return;
    // React doesn't reliably reflect `muted` on hydration; autoplay needs it.
    video.muted = true;

    let inView = true;
    const sync = () => {
      if (inView && !reduced.matches && !document.hidden) {
        // Autoplay can still be refused (e.g. Low Power Mode): keep the poster.
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <video
      ref={ref}
      aria-hidden="true"
      tabIndex={-1}
      muted
      loop
      playsInline
      disablePictureInPicture
      preload="none"
      poster={poster}
      className={cn(
        "absolute inset-0 h-full w-full object-cover invert hue-rotate-180 dark:filter-none",
        className
      )}
    >
      <source src={src} type="video/webm" />
    </video>
  );
}
