import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PanelStack, PanelStackItem } from "@/components/motion/panel-stack";
import { ServicesHero } from "@/components/sections/services-hero";
import { ServicesStack } from "@/components/sections/services-stack";
import { Process } from "@/components/sections/process";
import { ServicesFaq, servicesFaqs } from "@/components/sections/services-faq";
import { Contact } from "@/components/sections/contact";
import { JsonLd } from "@/components/seo/json-ld";
import { buildServicesJsonLd } from "@/lib/structured-data";
import { serviceOfferings } from "@/lib/services-data";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  // `absolute` opts out of the "%s | Snaper Digital" template, tuned to the
  // ~50-60 char SEO target.
  title: {
    absolute: "Web Development & AI Automation Services | Snaper Digital",
  },
  description:
    "Web development, AI automation, branding, landing pages and custom headless ecommerce. Explore everything Snaper Digital designs, builds and automates.",
  alternates: pageAlternates("/services"),
  openGraph: {
    type: "website",
    url: `${siteConfig.url}/services`,
    title: "Web Development & AI Automation Services | Snaper Digital",
    description:
      "Web development, AI automation, branding, landing pages and custom headless ecommerce, built and automated by Snaper Digital.",
    images: [{ url: siteConfig.ogImage }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Development & AI Automation Services | Snaper Digital",
    description:
      "Web development, AI automation, branding, landing pages and custom headless ecommerce, built by Snaper Digital.",
    images: [siteConfig.ogImage],
  },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={buildServicesJsonLd(serviceOfferings, servicesFaqs)} />
      <Header />
      <main>
        {/* The hero pins and recedes; each service panel then slides over
            the one before it. */}
        <PanelStack>
          <PanelStackItem pinTop={0} depth={0.9}>
            <ServicesHero />
          </PanelStackItem>
          <ServicesStack />
        </PanelStack>
        <Process />
        <ServicesFaq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
