"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Hydration-safe media query. Returns `false` on the server and while
 * hydrating (so markup matches the server HTML), then the real value, and
 * follows changes such as a window resize.
 */
export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    [query]
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  );
}
