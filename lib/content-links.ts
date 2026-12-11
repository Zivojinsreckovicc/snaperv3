import { legacyRedirects } from "./legacy-redirects";

/**
 * Cleans up links typed into CMS content so they point straight at the page
 * they end up on, with no redirect hops.
 *
 * Posts migrated from the old static site still link to
 * `https://snaperdigital.com/contact.html`, `/blog/posts/…` and similar. Each
 * of those works, but through one or two redirects (apex -> www, then the
 * legacy path -> the new one), and crawlers report every one. A few also carry
 * a stray quote (`…/web-development.html/%22`) that 404s.
 *
 * Own-site links become root-relative paths, resolved through the same table
 * as the server-side redirects (lib/legacy-redirects.ts). Every other href is
 * returned unchanged.
 */

/** Matches an absolute URL on this site (apex or www, http or https). */
const OWN_ORIGIN = /^(?:https?:)?\/\/(?:www\.)?snaperdigital\.com(?=[/?#]|$)/i;

/** A stray quote (`"`, `%22`) left at the end of a path by a copy-paste slip. */
const TRAILING_QUOTES = /(?:\/?(?:%22|"))+$/i;

const redirectMap = new Map(
  legacyRedirects.map(({ source, destination }) => [source, destination]),
);

/** Follows the legacy redirect table to a path's final destination. */
function resolveRedirects(path: string): string {
  let current = path;
  // A handful of hops is plenty; the cap guards against a future cycle.
  for (let hop = 0; hop < 5; hop++) {
    const next = redirectMap.get(current);
    if (!next || next === current) break;
    current = next;
  }
  return current;
}

export function normalizeContentHref(href: string): string {
  const trimmed = href.trim();
  const local = trimmed.replace(OWN_ORIGIN, "");
  const isOwnAbsolute = local !== trimmed;
  // Leave external URLs, mailto:, tel:, #anchors and relative paths alone.
  if (!isOwnAbsolute && !trimmed.startsWith("/")) return href;
  if (trimmed.startsWith("//") && !isOwnAbsolute) return href;

  const match = /^([^?#]*)(.*)$/.exec(local);
  const rawPath = match?.[1] ?? "";
  const suffix = match?.[2] ?? "";

  let path = rawPath.replace(TRAILING_QUOTES, "");
  if (path.length > 1) path = path.replace(/\/+$/, "");
  if (path === "") path = "/";

  return `${resolveRedirects(path)}${suffix}`;
}

/** True for hrefs that leave the site (after normalization). */
export function isExternalHref(href: string): boolean {
  return /^(?:https?:)?\/\//i.test(href);
}
