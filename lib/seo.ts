import type { Metadata } from "next";
import { absoluteUrl, serbianUrlFor } from "@/lib/routes";
import { siteConfig } from "@/lib/site";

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

/**
 * Full metadata (title, description, canonical + hreflang, OG, Twitter) for a
 * standalone landing page whose copy lives in a typed content object.
 */
export function landingMetadata(page: {
  path: string;
  metaTitle: string;
  metaDescription: string;
}): Metadata {
  const { path, metaTitle: title, metaDescription: description } = page;
  return {
    title: { absolute: title },
    description,
    alternates: pageAlternates(path),
    openGraph: {
      type: "website",
      url: absoluteUrl(path),
      title,
      description,
      images: [{ url: siteConfig.ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [siteConfig.ogImage],
    },
  };
}
