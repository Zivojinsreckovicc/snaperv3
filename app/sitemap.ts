import type { MetadataRoute } from "next";
import { client } from "@/sanity/lib/client";
import { POSTS_SITEMAP_QUERY } from "@/sanity/lib/queries";
import { serviceSlugs } from "@/lib/services-data";
import { authorSlugs } from "@/lib/authors";
import { searchServicePages } from "@/lib/search-services";
import { siteConfig } from "@/lib/site";
import { languageAlternates } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/services",
    "/work",
    "/pricing",
    "/about",
    "/contact",
    "/blog",
    "/web-development-for-saas-companies",
    ...searchServicePages.map((p) => p.path),
    ...serviceSlugs.map((slug) => `/services/${slug}`),
    "/authors",
    ...authorSlugs.map((slug) => `/authors/${slug}`),
    "/privacy",
    "/terms",
  ].map((path) => {
    const isLegal = path === "/privacy" || path === "/terms";
    // hreflang pairing with snaperdigital.rs, mirroring the on-page tags.
    const languages = languageAlternates(path || "/");
    return {
      url: `${base}${path}`,
      lastModified: new Date(),
      changeFrequency: isLegal ? "yearly" : "weekly",
      priority: path === "" ? 1 : isLegal ? 0.3 : 0.8,
      ...(languages ? { alternates: { languages } } : {}),
    };
  });

  let posts: MetadataRoute.Sitemap = [];
  try {
    const data = await client
      .withConfig({ useCdn: false })
      .fetch<{ slug: string; _updatedAt: string }[]>(POSTS_SITEMAP_QUERY);
    posts = (data ?? []).map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: new Date(p._updatedAt),
      changeFrequency: "weekly",
      priority: 0.7,
    }));
  } catch {
    // If Sanity is unreachable at build time, still emit the static routes.
    posts = [];
  }

  return [...staticRoutes, ...posts];
}
