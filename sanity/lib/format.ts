import type { PortableTextBlock } from "next-sanity";

/** Human date, e.g. "June 20, 2026". */
export function formatDate(date?: string) {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/** Plain text of a single Portable Text block (empty for non-text blocks). */
export function blockText(block: PortableTextBlock): string {
  if (block._type !== "block" || !Array.isArray(block.children)) return "";
  return (block.children as { text?: string }[])
    .map((child) => child.text ?? "")
    .join("");
}

/** Flattens Portable Text to plain paragraphs (for JSON-LD, previews). */
export function toPlainText(blocks: PortableTextBlock[] = []): string {
  return blocks.map(blockText).filter(Boolean).join("\n\n").trim();
}

/**
 * URL-safe slug from text, e.g. "Strateško poređenje" -> "stratesko-poredjenje".
 * Used for heading anchors and the Studio's slug "Generate" button. Accents
 * are dropped (š -> s), but đ has no decomposed form, so it is spelled "dj"
 * first, matching snaperdigital.rs URLs like /blog/shopify-ili-prilagodjen-web-shop.
 */
export function slugify(text: string, maxLength = 80): string {
  return text
    .toLowerCase()
    .replace(/đ/g, "dj")
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, maxLength)
    .replace(/^-+|-+$/g, "");
}

/** Rough reading time in minutes from a Portable Text body (~200 wpm). */
export function readingTime(blocks?: PortableTextBlock[]) {
  if (!blocks?.length) return 1;
  const words = blocks.reduce(
    (total, block) => total + blockText(block).split(/\s+/).filter(Boolean).length,
    0
  );
  return Math.max(1, Math.round(words / 200));
}
