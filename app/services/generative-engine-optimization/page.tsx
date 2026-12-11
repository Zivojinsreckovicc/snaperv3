import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SearchServiceLanding } from "@/components/sections/search-service-landing";
import { JsonLd } from "@/components/seo/json-ld";
import { getAuthor } from "@/lib/authors";
import { geoPage as page } from "@/lib/search-services";
import { landingMetadata } from "@/lib/seo";
import { buildSearchServiceJsonLd } from "@/lib/structured-data";

// Static segment: takes precedence over /services/[slug].
export const metadata: Metadata = landingMetadata(page);

export default function GenerativeEngineOptimizationPage() {
  const author = getAuthor(page.authorSlug);
  if (!author) notFound();

  return (
    <>
      <JsonLd data={buildSearchServiceJsonLd(page, author)} />
      <Header />
      <main>
        <SearchServiceLanding page={page} author={author} />
      </main>
      <Footer />
    </>
  );
}
