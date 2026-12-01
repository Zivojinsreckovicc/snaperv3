import type { Metadata } from "next";
import { absoluteUrl, serbianUrlFor } from "@/lib/routes";

/**
 * hreflang map for a path: `en` (this page), `sr` (its snaperdigital.rs twin)
 * and `x-default` (the international .com), or undefined when the page has
 * no Serbian twin. Used by page metadata and the sitemap.
 */
export function languageAlternates(
  path: string,
): Record<string, string> | undefined {
  const sr = serbianUrlFor(path);
  if (!sr) return undefined;
  const en = absoluteUrl(path);
  return { en, sr, "x-default": en };
}

/**
 * Canonical + hreflang alternates for a page. Next.js replaces (not merges)
 * the layout's `alternates`, so every page sets both through here.
 */
export function pageAlternates(path: string): Metadata["alternates"] {
  const languages = languageAlternates(path);
  return { canonical: path, ...(languages ? { languages } : {}) };
}
