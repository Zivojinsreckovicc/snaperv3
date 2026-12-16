import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CaseStudyHero } from "@/components/sections/case-study-hero";
import { CaseStudyStory } from "@/components/sections/case-study-story";
import { CaseStudyGallery } from "@/components/sections/case-study-gallery";
import { CaseStudyMore } from "@/components/sections/case-study-more";
import { Contact } from "@/components/sections/contact";
import { JsonLd } from "@/components/seo/json-ld";
import { buildCaseStudyJsonLd } from "@/lib/structured-data";
import { getProjectBySlug, projectPath, projectSlugs } from "@/lib/projects";
import { pageAlternates } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

// Only the case studies in lib/projects.ts exist; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const path = projectPath(project.slug);
  const { metaTitle: title, metaDescription: description, keywords } =
    project.seo;
  const image = { url: project.cover.src, width: 1920, height: 1200, alt: project.cover.alt };

  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: pageAlternates(path),
    openGraph: {
      type: "article",
      url: `${siteConfig.url}${path}`,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [project.cover.src],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <JsonLd data={buildCaseStudyJsonLd(project)} />
      <Header />
      <main>
        <CaseStudyHero project={project} />
        <CaseStudyStory project={project} />
        <CaseStudyGallery project={project} />
        <CaseStudyMore project={project} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
