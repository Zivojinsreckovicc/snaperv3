import { servicesContent } from "@/lib/services-data";
import { authorSlugs } from "@/lib/authors";
import { siteConfig } from "@/lib/site";

/**
 * Serbian slug on snaperdigital.rs for each .com service, keyed by the .com
 * service id. A service missing here has no Serbian twin and gets no hreflang.
 */
const serbianServiceSlugs: Record<string, string> = {
  "web-development": "izrada-web-sajtova",
  "ai-automation": "ai-automatizacija",
  branding: "brending",
  "landing-pages": "landing-stranice",
  ecommerce: "izrada-online-prodavnica",
};

/**
 * English path on snaperdigital.com  <->  Serbian path on snaperdigital.rs.
 *
 * Drives the hreflang alternates on every paired page and in the sitemap.
 * This mirrors `routePairs` in the snaperv3-rs repo: Google only honours
 * hreflang when both sites point at each other, so change the two together.
 * Blog posts are written separately per language and are not paired.
 */
export const routePairs: { en: string; sr: string }[] = [
  { en: "/", sr: "/" },
  { en: "/services", sr: "/usluge" },
  ...servicesContent.flatMap((s) =>
    serbianServiceSlugs[s.id]
      ? [{ en: `/services/${s.id}`, sr: `/usluge/${serbianServiceSlugs[s.id]}` }]
      : [],
  ),
  { en: "/work", sr: "/radovi" },
  { en: "/about", sr: "/o-nama" },
  { en: "/pricing", sr: "/cene" },
  { en: "/contact", sr: "/kontakt" },
  { en: "/blog", sr: "/blog" },
  { en: "/authors", sr: "/autori" },
  // Author slugs are shared by both sites.
  ...authorSlugs.map((slug) => ({
    en: `/authors/${slug}`,
    sr: `/autori/${slug}`,
  })),
  { en: "/services/seo", sr: "/usluge/seo-optimizacija" },
  {
    en: "/services/generative-engine-optimization",
    sr: "/usluge/geo-optimizacija",
  },
  {
    en: "/web-development-for-saas-companies",
    sr: "/izrada-sajtova-za-saas-kompanije",
  },
  { en: "/privacy", sr: "/politika-privatnosti" },
  { en: "/terms", sr: "/uslovi-koriscenja" },
];

const enToSr = new Map(routePairs.map((p) => [p.en, p.sr]));

const withPath = (origin: string, path: string) =>
  path === "/" ? origin : `${origin}${path}`;

/** Absolute URL on this (.com) site for a path like "/about". */
export function absoluteUrl(path: string): string {
  return withPath(siteConfig.url, path);
}

/**
 * The Serbian (.rs) URL of an English path, or null when the page has no
 * counterpart (e.g. individual blog posts).
 */
export function serbianUrlFor(enPath: string): string | null {
  const clean = enPath.length > 1 ? enPath.replace(/\/+$/, "") : enPath;
  const sr = enToSr.get(clean);
  return sr === undefined ? null : withPath(siteConfig.serbianUrl, sr);
}
