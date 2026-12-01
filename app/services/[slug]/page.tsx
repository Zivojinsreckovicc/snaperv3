import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PanelStack, PanelStackItem } from "@/components/motion/panel-stack";
import { ServiceDetailHero } from "@/components/sections/service-detail-hero";
import {
  ServiceOutcomes,
  ServiceOverview,
} from "@/components/sections/service-overview";
import { ServiceCapabilities } from "@/components/sections/service-capabilities";
import { Process } from "@/components/sections/process";
import { Testimonials } from "@/components/sections/testimonials";
import { ServicesFaq } from "@/components/sections/services-faq";
import { OtherServices } from "@/components/sections/other-services";
import { Contact } from "@/components/sections/contact";
import { JsonLd } from "@/components/seo/json-ld";
import { buildServiceDetailJsonLd } from "@/lib/structured-data";
import {
  getServiceBySlug,
  serviceSlugs,
  servicesContent,
} from "@/lib/services-data";
import { siteConfig } from "@/lib/site";

const serviceFormSubjects: Partial<Record<string, string>> = {
  "web-development": "Web Development Inquiry from snaperdigital.com",
  "ai-automation": "AI Automation Inquiry from snaperdigital.com",
};

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  const url = `${siteConfig.url}/services/${service.id}`;
  return {
    title: { absolute: service.metaTitle },
    description: service.metaDescription,
    alternates: pageAlternates(`/services/${service.id}`),
    openGraph: {
      type: "website",
      url,
      title: service.metaTitle,
      description: service.metaDescription,
      images: [{ url: siteConfig.ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
      images: [siteConfig.ogImage],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <JsonLd data={buildServiceDetailJsonLd(service)} />
      <Header />
      <main>
        {/* Hero pins and recedes; the overview and outcome panels slide over
            it in turn. */}
        <PanelStack>
          <PanelStackItem pinTop={0} depth={0.9}>
            <ServiceDetailHero
              service={service}
              index={servicesContent.indexOf(service)}
              total={servicesContent.length}
            />
          </PanelStackItem>
          <PanelStackItem
            level={0}
            className="px-2.5 pb-2.5 sm:px-4 sm:pb-4 lg:px-5"
            innerClassName="rounded-[1.75rem] lg:rounded-[2.5rem]"
          >
            <ServiceOverview service={service} />
          </PanelStackItem>
          <PanelStackItem
            level={1}
            recede={false}
            className="px-2.5 sm:px-4 lg:px-5"
            innerClassName="rounded-[1.75rem] lg:rounded-[2.5rem]"
          >
            <ServiceOutcomes service={service} />
          </PanelStackItem>
        </PanelStack>
        <ServiceCapabilities service={service} />
        <Process />
        <Testimonials />
        <ServicesFaq
          items={service.faqs}
          heading={`${service.kicker}, answered.`}
          intro="The questions we hear most about this service. Still unsure? Just ask."
        />
        <OtherServices currentSlug={service.id} />
        <Contact subject={serviceFormSubjects[service.id]} />
      </main>
      <Footer />
    </>
  );
}
