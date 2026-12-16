import { brandFilm, primaryNav, services, siteConfig } from "@/lib/site";
import { projects, type Project } from "@/lib/projects";
import { pricingTiers } from "@/lib/pricing";
import { authorSameAs, type AuthorProfile } from "@/lib/authors";
import type { SearchServicePage } from "@/lib/search-services";

/**
 * Builds the site-wide SiteNavigationElement graph from `primaryNav`. Rendered
 * once in the root layout so every page exposes the primary navigation to
 * search engines. Top-level items plus the Services dropdown children are
 * flattened into individual nodes; relative hrefs are resolved to absolute URLs.
 */
export function buildSiteNavigationJsonLd() {
  const abs = (href: string) =>
    href.startsWith("http")
      ? href
      : `${siteConfig.url}${href === "/" ? "" : href}`;

  // Flatten top-level items + dropdown children, de-duplicating by URL so the
  // "All Services" link (which points back to /services) isn't listed twice.
  const seen = new Set<string>();
  const items: { name: string; url: string }[] = [];
  for (const item of primaryNav) {
    const url = abs(item.href);
    if (!seen.has(url)) {
      seen.add(url);
      items.push({ name: item.label, url });
    }
    for (const child of item.children ?? []) {
      const childUrl = abs(child.href);
      if (!seen.has(childUrl)) {
        seen.add(childUrl);
        items.push({ name: child.label, url: childUrl });
      }
    }
  }

  return {
    "@context": "https://schema.org",
    "@graph": items.map((item, i) => ({
      "@type": "SiteNavigationElement",
      "@id": `${siteConfig.url}/#nav-${i + 1}`,
      position: i + 1,
      name: item.name,
      url: item.url,
      isPartOf: { "@id": `${siteConfig.url}/#website` },
    })),
  };
}

/**
 * Builds the JSON-LD graph for a simple legal/utility page (e.g. /privacy): a
 * WebPage tied to the site's Organization/WebSite plus a Home -> {name}
 * BreadcrumbList. `path` is the clean route (e.g. "/privacy").
 */
export function buildLegalPageJsonLd(opts: {
  name: string;
  path: string;
  description: string;
}) {
  const orgId = `${siteConfig.url}/#organization`;
  const url = `${siteConfig.url}${opts.path}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}/#webpage`,
        url,
        name: opts.name,
        description: opts.description,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: { "@id": orgId },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: opts.name, item: url },
        ],
      },
    ],
  };
}

/**
 * Builds the JSON-LD graph for the /blog index: a Blog node tied to the site's
 * Organization/WebSite, a BreadcrumbList, and an ItemList of BlogPosting entries
 * (one per published post). Reuses the shared @id nodes for a connected graph.
 */
export function buildBlogIndexJsonLd(
  posts: { slug: string; title: string; excerpt?: string; publishedAt?: string }[]
) {
  const orgId = `${siteConfig.url}/#organization`;
  const blogUrl = `${siteConfig.url}/blog`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${blogUrl}/#blog`,
        url: blogUrl,
        name: `${siteConfig.name} Blog`,
        description:
          "Practical articles on web design, development, conversion and AI automation from the Snaper Digital team.",
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        publisher: { "@id": orgId },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${blogUrl}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Blog", item: blogUrl },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${blogUrl}/#posts`,
        itemListOrder: "https://schema.org/ItemListOrderDescending",
        numberOfItems: posts.length,
        itemListElement: posts.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${blogUrl}/${p.slug}`,
          item: {
            "@type": "BlogPosting",
            "@id": `${blogUrl}/${p.slug}/#article`,
            headline: p.title,
            description: p.excerpt,
            url: `${blogUrl}/${p.slug}`,
            datePublished: p.publishedAt,
            author: { "@id": orgId },
            publisher: { "@id": orgId },
          },
        })),
      },
    ],
  };
}

/**
 * Builds the JSON-LD graph for an author profile page (/authors/[slug]): a
 * ProfilePage whose mainEntity is a Person (jobTitle, knowsAbout, worksFor the
 * Organization), plus a Home -> Authors -> {name} BreadcrumbList. Reuses the
 * Organization @id for a connected graph.
 */
export function buildAuthorJsonLd(author: AuthorProfile) {
  const orgId = `${siteConfig.url}/#organization`;
  const url = `${siteConfig.url}/authors/${author.slug}`;
  const personId = `${url}/#person`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${url}/#webpage`,
        url,
        name: `${author.name} — ${author.role}`,
        description: author.metaDescription,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: { "@id": personId },
        mainEntity: { "@id": personId },
        inLanguage: "en",
      },
      {
        "@type": "Person",
        "@id": personId,
        name: author.name,
        url,
        jobTitle: author.role,
        description: author.tagline,
        image: author.image ? `${siteConfig.url}${author.image}` : undefined,
        knowsAbout: author.expertise,
        worksFor: { "@id": orgId },
        sameAs: authorSameAs(author),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Authors",
            item: `${siteConfig.url}/authors`,
          },
          { "@type": "ListItem", position: 3, name: author.name, item: url },
        ],
      },
    ],
  };
}

/**
 * Builds the JSON-LD graph for the authors index (/authors): a CollectionPage
 * whose mainEntity is an ItemList of the team's Person nodes, plus a
 * Home -> Authors BreadcrumbList. Each Person reuses the @id from its profile
 * page so the graphs connect.
 */
export function buildAuthorsIndexJsonLd(
  list: AuthorProfile[],
  description: string,
) {
  const orgId = `${siteConfig.url}/#organization`;
  const url = `${siteConfig.url}/authors`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}/#webpage`,
        url,
        name: `${siteConfig.name} Authors`,
        description,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: { "@id": orgId },
        mainEntity: { "@id": `${url}/#authors` },
        inLanguage: "en",
      },
      {
        "@type": "ItemList",
        "@id": `${url}/#authors`,
        numberOfItems: list.length,
        itemListElement: list.map((author, i) => {
          const profileUrl = `${url}/${author.slug}`;
          return {
            "@type": "ListItem",
            position: i + 1,
            url: profileUrl,
            item: {
              "@type": "Person",
              "@id": `${profileUrl}/#person`,
              name: author.name,
              url: profileUrl,
              jobTitle: author.role,
              image: author.image
                ? `${siteConfig.url}${author.image}`
                : undefined,
              knowsAbout: author.expertise,
              worksFor: { "@id": orgId },
              sameAs: authorSameAs(author),
            },
          };
        }),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Authors", item: url },
        ],
      },
    ],
  };
}

/**
 * Builds the JSON-LD graph for the home page: Organization, WebSite,
 * ProfessionalService and a Service node per offering. Kept in one @graph so
 * nodes can reference each other via @id.
 */
export function buildHomeJsonLd() {
  const orgId = `${siteConfig.url}/#organization`;
  const siteId = `${siteConfig.url}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: siteConfig.name,
        url: siteConfig.url,
        logo: `${siteConfig.url}${siteConfig.logo}`,
        description: siteConfig.description,
        email: siteConfig.email,
        sameAs: Object.values(siteConfig.socials),
      },
      {
        "@type": "WebSite",
        "@id": siteId,
        url: siteConfig.url,
        name: siteConfig.name,
        publisher: { "@id": orgId },
        inLanguage: "en",
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteConfig.url}/#service`,
        name: siteConfig.name,
        image: `${siteConfig.url}${siteConfig.logo}`,
        url: siteConfig.url,
        email: siteConfig.email,
        areaServed: "Worldwide",
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.address.street,
          addressLocality: siteConfig.address.city,
          postalCode: siteConfig.address.postalCode,
          addressCountry: siteConfig.address.country,
        },
        parentOrganization: { "@id": orgId },
        makesOffer: services.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.title,
            description: s.description,
            provider: { "@id": orgId },
          },
        })),
      },
      {
        "@type": "VideoObject",
        "@id": `${siteConfig.url}/#brand-film`,
        name: brandFilm.title,
        description: brandFilm.description,
        thumbnailUrl: brandFilm.thumbnail,
        uploadDate: brandFilm.uploadDate,
        duration: brandFilm.duration,
        contentUrl: `https://www.youtube.com/watch?v=${brandFilm.youtubeId}`,
        embedUrl: `https://www.youtube.com/embed/${brandFilm.youtubeId}`,
        publisher: { "@id": orgId },
        inLanguage: "en",
      },
    ],
  };
}

/**
 * Builds the JSON-LD graph for the /work page: a CollectionPage tied to the
 * site's Organization, a BreadcrumbList, and an ItemList whose entries point
 * at each project's case study. Reuses the Organization @id for a connected
 * graph.
 */
export function buildWorkJsonLd() {
  const orgId = `${siteConfig.url}/#organization`;
  const workUrl = `${siteConfig.url}/work`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${workUrl}/#webpage`,
        url: workUrl,
        name: `Web Design, App & Automation Case Studies | ${siteConfig.name}`,
        description:
          "Websites, mobile apps and automation systems designed and built by Snaper Digital for hospitality, fintech, real estate and sports clients.",
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: { "@id": orgId },
        mainEntity: { "@id": `${workUrl}/#projects` },
        breadcrumb: { "@id": `${workUrl}/#breadcrumb` },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${workUrl}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Work", item: workUrl },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${workUrl}/#projects`,
        name: "Case studies",
        numberOfItems: projects.length,
        itemListElement: projects.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${workUrl}/${p.slug}`,
          name: p.headline,
        })),
      },
    ],
  };
}

/**
 * Builds the JSON-LD graph for a /work/[slug] case study: the WebPage, its
 * BreadcrumbList, the client website as a CreativeWork created by the
 * Organization, and, when the project ships one, the MobileApplication.
 */
export function buildCaseStudyJsonLd(project: Project) {
  const orgId = `${siteConfig.url}/#organization`;
  const url = `${siteConfig.url}/work/${project.slug}`;
  const workId = `${url}/#work`;
  const image = `${siteConfig.url}${project.cover.src}`;
  const languageCodes: Record<string, string> = {
    English: "en",
    Serbian: "sr",
    Slovenian: "sl",
    Italian: "it",
  };
  const inLanguage = project.languages
    .map((l) => languageCodes[l])
    .filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}/#webpage`,
        url,
        name: project.seo.metaTitle,
        description: project.seo.metaDescription,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        breadcrumb: { "@id": `${url}/#breadcrumb` },
        mainEntity: { "@id": workId },
        primaryImageOfPage: { "@type": "ImageObject", url: image },
        publisher: { "@id": orgId },
        keywords: project.seo.keywords.join(", "),
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Work",
            item: `${siteConfig.url}/work`,
          },
          { "@type": "ListItem", position: 3, name: project.title, item: url },
        ],
      },
      {
        "@type": "WebSite",
        "@id": workId,
        name: project.title,
        url: `https://${project.url}`,
        description: project.intro,
        image: [
          image,
          ...project.gallery.map((g) => `${siteConfig.url}${g.src}`),
        ],
        creator: { "@id": orgId },
        dateCreated: String(project.year),
        genre: project.industry,
        keywords: project.seo.keywords.join(", "),
        ...(inLanguage.length ? { inLanguage } : {}),
        ...(project.award ? { award: project.award.name } : {}),
      },
      ...(project.app
        ? [
            {
              "@type": "MobileApplication",
              "@id": `${url}/#app`,
              name: project.app.name,
              operatingSystem: project.app.platform,
              applicationCategory: project.app.schemaCategory,
              description: project.app.summary,
              url: project.app.storeUrl,
              image: `${siteConfig.url}${project.app.icon.src}`,
              screenshot: project.app.screens.map(
                (s) => `${siteConfig.url}${s.src}`,
              ),
              creator: { "@id": orgId },
              ...(project.app.free
                ? { offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" } }
                : {}),
            },
          ]
        : []),
    ],
  };
}

/**
 * Builds the JSON-LD graph for the /services page: a CollectionPage tied to the
 * site's Organization, a BreadcrumbList, a Service node per offering, and a
 * FAQPage from the on-page Q&A. Reuses the Organization @id for a connected
 * graph.
 */
export function buildServicesJsonLd(
  offerings: { id: string; name: string; description: string }[],
  faqs: { question: string; answer: string }[]
) {
  const orgId = `${siteConfig.url}/#organization`;
  const servicesUrl = `${siteConfig.url}/services`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${servicesUrl}/#webpage`,
        url: servicesUrl,
        name: `Services | ${siteConfig.name}`,
        description:
          "Web development, AI automation, branding, landing pages and custom headless ecommerce, designed, built and automated by Snaper Digital.",
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: { "@id": orgId },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${servicesUrl}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Services", item: servicesUrl },
        ],
      },
      ...offerings.map((o) => ({
        "@type": "Service",
        "@id": `${servicesUrl}/#${o.id}`,
        name: o.name,
        description: o.description,
        provider: { "@id": orgId },
        areaServed: "Worldwide",
        url: `${servicesUrl}#${o.id}`,
      })),
      {
        "@type": "FAQPage",
        "@id": `${servicesUrl}/#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };
}

/**
 * Builds the JSON-LD graph for a single /services/[slug] page: a Service node
 * (with its capabilities as an OfferCatalog), a BreadcrumbList, and a FAQPage
 * from the service's Q&A. Reuses the Organization @id for a connected graph.
 */
export function buildServiceDetailJsonLd(service: {
  id: string;
  kicker: string;
  metaDescription: string;
  deliverables: string[];
  faqs: { question: string; answer: string }[];
}) {
  const orgId = `${siteConfig.url}/#organization`;
  const url = `${siteConfig.url}/services/${service.id}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}/#service`,
        name: service.kicker,
        description: service.metaDescription,
        url,
        provider: { "@id": orgId },
        areaServed: "Worldwide",
        serviceType: service.kicker,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${service.kicker} deliverables`,
          itemListElement: service.deliverables.map((d) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: d },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${siteConfig.url}/services`,
          },
          { "@type": "ListItem", position: 3, name: service.kicker, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}/#faq`,
        mainEntity: service.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };
}

/**
 * Builds Service, WebPage, breadcrumb and FAQ structured data for the
 * SaaS-focused marketing website landing page.
 */
export function buildSaasMarketingWebsiteJsonLd(
  faqs: { question: string; answer: string }[]
) {
  const orgId = siteConfig.url + "/#organization";
  const url = siteConfig.url + "/web-development-for-saas-companies";
  const name = "Web Development for SaaS Companies";
  const description =
    "Conversion-focused design and web development for SaaS marketing websites, campaign landing pages, demo flows and lead capture systems.";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url + "/#webpage",
        url,
        name,
        description,
        isPartOf: { "@id": siteConfig.url + "/#website" },
        about: { "@id": url + "/#service" },
        inLanguage: "en",
      },
      {
        "@type": "Service",
        "@id": url + "/#service",
        name,
        description,
        serviceType: "SaaS marketing website design and development",
        provider: { "@id": orgId },
        areaServed: "Worldwide",
        audience: {
          "@type": "BusinessAudience",
          audienceType: "SaaS companies running marketing campaigns",
        },
        url,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "SaaS marketing website services",
          itemListElement: [
            "Positioning and page strategy",
            "SaaS marketing website design",
            "Front-end development",
            "Campaign landing pages",
            "Analytics and CRM integration",
            "Technical SEO foundations",
          ].map((item) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: item },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": url + "/#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": url + "/#faq",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };
}

/**
 * Builds WebPage, Service, Person (author), BreadcrumbList and FAQPage nodes
 * for the SEO / GEO service landings. The author's Person @id matches the one
 * on their /authors profile page, so the graphs connect for EEAT.
 */
export function buildSearchServiceJsonLd(
  page: SearchServicePage,
  author: AuthorProfile
) {
  const orgId = `${siteConfig.url}/#organization`;
  const url = `${siteConfig.url}${page.path}`;
  const authorUrl = `${siteConfig.url}/authors/${author.slug}`;
  const personId = `${authorUrl}/#person`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}/#webpage`,
        url,
        name: page.metaTitle,
        description: page.metaDescription,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: { "@id": `${url}/#service` },
        breadcrumb: { "@id": `${url}/#breadcrumb` },
        author: { "@id": personId },
        reviewedBy: { "@id": personId },
        publisher: { "@id": orgId },
        dateModified: page.dateModified,
        inLanguage: "en",
      },
      {
        "@type": "Service",
        "@id": `${url}/#service`,
        name: page.name,
        description: page.metaDescription,
        serviceType: page.serviceType,
        url,
        provider: { "@id": orgId },
        areaServed: "Worldwide",
        audience: {
          "@type": "BusinessAudience",
          audienceType: "B2B companies and small to mid-sized businesses",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${page.name} deliverables`,
          itemListElement: [
            page.audit.badge,
            ...page.services.items.map((s) => s.title),
          ].map((name) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name },
          })),
        },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: author.name,
        url: authorUrl,
        jobTitle: author.role,
        description: author.tagline,
        image: author.image ? `${siteConfig.url}${author.image}` : undefined,
        knowsAbout: author.expertise,
        worksFor: { "@id": orgId },
        sameAs: authorSameAs(author),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${siteConfig.url}/services`,
          },
          { "@type": "ListItem", position: 3, name: page.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}/#faq`,
        mainEntity: page.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };
}

/**
 * Builds the JSON-LD graph for the /about page: an AboutPage tied to the site's
 * Organization (with foundingDate and telephone), a BreadcrumbList, and a
 * FAQPage from the on-page Q&A. Reuses the Organization @id for a connected
 * graph.
 */
export function buildAboutJsonLd(faqs: { question: string; answer: string }[]) {
  const orgId = `${siteConfig.url}/#organization`;
  const aboutUrl = `${siteConfig.url}/about`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${aboutUrl}/#webpage`,
        url: aboutUrl,
        name: `About ${siteConfig.name}`,
        description:
          "The story, values and journey behind Snaper Digital, a small studio building conversion-focused websites and AI automation for businesses worldwide.",
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: { "@id": orgId },
        inLanguage: "en",
      },
      {
        "@type": "Organization",
        "@id": orgId,
        name: siteConfig.name,
        url: siteConfig.url,
        logo: `${siteConfig.url}${siteConfig.logo}`,
        description: siteConfig.description,
        email: siteConfig.email,
        telephone: siteConfig.phoneSchema,
        foundingDate: "2021",
        sameAs: Object.values(siteConfig.socials),
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.address.street,
          addressLocality: siteConfig.address.city,
          postalCode: siteConfig.address.postalCode,
          addressCountry: siteConfig.address.country,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${aboutUrl}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "About", item: aboutUrl },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${aboutUrl}/#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };
}

/**
 * Builds the JSON-LD graph for the /pricing page: a WebPage tied to the site's
 * Organization, a BreadcrumbList, and a Service node per pricing tier carrying
 * an Offer with a min/max priceSpecification. Reuses the Organization @id.
 */
export function buildPricingJsonLd() {
  const orgId = `${siteConfig.url}/#organization`;
  const pricingUrl = `${siteConfig.url}/pricing`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pricingUrl}/#webpage`,
        url: pricingUrl,
        name: `Pricing | ${siteConfig.name}`,
        description:
          "Transparent, outcome-based pricing for websites and AI automation. Real-world ranges from shipped projects, with exact quotes confirmed after a short call.",
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: { "@id": orgId },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pricingUrl}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Pricing", item: pricingUrl },
        ],
      },
      ...pricingTiers.map((tier) => ({
        "@type": "Service",
        "@id": `${pricingUrl}/#${tier.slug}`,
        name: tier.name,
        description: tier.summary,
        provider: { "@id": orgId },
        areaServed: "Worldwide",
        offers: {
          "@type": "Offer",
          url: pricingUrl,
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: "USD",
            minPrice: tier.min,
            maxPrice: tier.max,
          },
        },
      })),
    ],
  };
}

/**
 * Builds the JSON-LD graph for the /contact page: a ContactPage node tied to
 * the site's Organization, a BreadcrumbList, and a FAQPage from the on-page
 * Q&A. Reuses the Organization @id from the home graph for a connected graph.
 */
export function buildContactJsonLd(
  faqs: { question: string; answer: string }[]
) {
  const orgId = `${siteConfig.url}/#organization`;
  const contactUrl = `${siteConfig.url}/contact`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${contactUrl}/#webpage`,
        url: contactUrl,
        name: `Contact ${siteConfig.name}`,
        description:
          "Get in touch with Snaper Digital about a conversion-focused website or AI automation project.",
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: { "@id": orgId },
        inLanguage: "en",
      },
      {
        "@type": "Organization",
        "@id": orgId,
        name: siteConfig.name,
        url: siteConfig.url,
        logo: `${siteConfig.url}${siteConfig.logo}`,
        email: siteConfig.email,
        sameAs: Object.values(siteConfig.socials),
        contactPoint: {
          "@type": "ContactPoint",
          telephone: siteConfig.phoneSchema,
          email: siteConfig.email,
          contactType: "Customer Service",
          areaServed: "Worldwide",
          availableLanguage: ["English"],
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.address.street,
          addressLocality: siteConfig.address.city,
          postalCode: siteConfig.address.postalCode,
          addressCountry: siteConfig.address.country,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${contactUrl}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Contact",
            item: contactUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${contactUrl}/#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      },
    ],
  };
}
