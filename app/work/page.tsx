import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WorkHero } from "@/components/sections/work-hero";
import { WorkGallery } from "@/components/sections/work-gallery";
import { WorkApps } from "@/components/sections/work-apps";
import { WorkAutomations } from "@/components/sections/work-automations";
import { WorkTrust } from "@/components/sections/work-trust";
import { Contact } from "@/components/sections/contact";
import { JsonLd } from "@/components/seo/json-ld";
import { buildWorkJsonLd } from "@/lib/structured-data";
import { siteConfig } from "@/lib/site";

const title = "Web Design, App & Automation Case Studies | Snaper Digital";
const description =
  "Websites, mobile apps and automations by Snaper Digital for cafés, fintech, real estate and sports clients, including an Awwwards-nominated café site.";

export const metadata: Metadata = {
  // `absolute` opts out of the "%s | Snaper Digital" template.
  title: { absolute: title },
  description,
  alternates: pageAlternates("/work"),
  openGraph: {
    type: "website",
    url: `${siteConfig.url}/work`,
    title,
    description,
    images: [{ url: "/imgs/work/kvart-cafe/kvart-cafe-obrenovac-website-homepage.webp" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/imgs/work/kvart-cafe/kvart-cafe-obrenovac-website-homepage.webp"],
  },
};

export default function WorkPage() {
  return (
    <>
      <JsonLd data={buildWorkJsonLd()} />
      <Header />
      <main>
        <WorkHero />
        <WorkGallery />
        <WorkApps />
        <WorkAutomations />
        <WorkTrust />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
