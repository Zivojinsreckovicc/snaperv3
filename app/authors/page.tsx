import type { Metadata } from "next";
import Link from "next/link";
import { CaretRight } from "@phosphor-icons/react/ssr";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Contact } from "@/components/sections/contact";
import { Reveal } from "@/components/motion/reveal";
import { Container, Eyebrow, GradientText, Heading, Lead } from "@/components/ui";
import { CtaLink } from "@/components/ui/cta-link";
import { AuthorCard } from "@/components/blog/author-card";
import { PostCard } from "@/components/blog/post-card";
import { JsonLd } from "@/components/seo/json-ld";
import { sanityFetch } from "@/sanity/lib/fetch";
import { POSTS_QUERY } from "@/sanity/lib/queries";
import type { PostCard as PostCardData } from "@/sanity/lib/types";
import { authors } from "@/lib/authors";
import { landingMetadata } from "@/lib/seo";
import { buildAuthorsIndexJsonLd } from "@/lib/structured-data";

export const revalidate = 60;

const page = {
  path: "/authors",
  metaTitle: "Meet the Authors: Web, AI Automation & SEO | Snaper Digital",
  metaDescription:
    "Meet the Snaper Digital authors: the people behind our articles on web design, AI automation, SEO and GEO, written from hands-on client work.",
};

export const metadata: Metadata = landingMetadata(page);

async function getPosts(): Promise<PostCardData[]> {
  try {
    return await sanityFetch<PostCardData[]>({
      query: POSTS_QUERY,
      tags: ["post"],
    });
  } catch {
    // Sanity unreachable: profiles still render, counts and latest are hidden.
    return [];
  }
}

const pad = (n: number) => String(n).padStart(2, "0");

export default async function AuthorsPage() {
  const posts = await getPosts();

  const countBySlug = new Map<string, number>();
  for (const post of posts) {
    const slug = post.author?.slug;
    if (slug) countBySlug.set(slug, (countBySlug.get(slug) ?? 0) + 1);
  }

  const specialties = new Set(authors.flatMap((a) => a.expertise)).size;
  const stats = [
    { value: pad(authors.length), label: "Authors" },
    ...(posts.length > 0
      ? [{ value: pad(posts.length), label: "Articles published" }]
      : []),
    { value: pad(specialties), label: "Specialties covered" },
  ];
  const latest = posts.slice(0, 3);

  return (
    <>
      <JsonLd data={buildAuthorsIndexJsonLd(authors, page.metaDescription)} />
      <Header />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-grid pb-16 pt-32 sm:pb-20 sm:pt-40 lg:pb-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[70vh] bg-radial-glow"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[-8rem] top-32 h-80 w-80 rounded-full border border-accent/10 sm:h-[34rem] sm:w-[34rem]"
          />
          <Container className="relative max-w-7xl">
            <Reveal>
              <nav
                aria-label="Breadcrumb"
                className="mb-12 flex items-center gap-1.5 text-sm text-muted-foreground lg:mb-16"
              >
                <Link href="/" className="transition-colors hover:text-foreground">
                  Home
                </Link>
                <CaretRight weight="bold" className="h-3.5 w-3.5 opacity-60" />
                <span className="text-foreground">Authors</span>
              </nav>
            </Reveal>

            <div className="grid gap-14 lg:grid-cols-12 lg:items-end lg:gap-8">
              <Reveal className="lg:col-span-8">
                <Eyebrow>The Snaper Digital team</Eyebrow>
                <h1 className="mt-5 text-balance font-display text-[clamp(3rem,7.5vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.055em] text-foreground">
                  The people behind{" "}
                  <GradientText className="pb-[0.08em]">every article</GradientText>
                </h1>
                <Lead className="mt-7">
                  Our articles are written by the people doing the work: building
                  websites, automating workflows and growing search visibility
                  for clients. Meet the authors and what each of them covers.
                </Lead>
              </Reveal>

              <Reveal delay={0.08} className="lg:col-span-4 lg:pl-8">
                <dl className="border-t border-border/80">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="flex items-baseline justify-between gap-6 border-b border-border/80 py-4 sm:py-5"
                    >
                      <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        {stat.label}
                      </dt>
                      <dd className="font-display text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </Container>
        </section>

        {/* Roster */}
        <section className="relative bg-background pb-24 sm:pb-32">
          <Container className="max-w-7xl">
            <div className="grid gap-6 sm:gap-8">
              {authors.map((author, i) => (
                <AuthorCard
                  key={author.slug}
                  author={author}
                  index={i}
                  articleCount={countBySlug.get(author.slug) ?? 0}
                  reverse={i % 2 === 1}
                  priority={i === 0}
                />
              ))}
            </div>
          </Container>
        </section>

        {/* Latest writing across the team */}
        {latest.length > 0 ? (
          <section className="relative border-t border-border/70 bg-background-subtle py-24 sm:py-32">
            <Container className="max-w-7xl">
              <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <Eyebrow>From the blog</Eyebrow>
                  <Heading as={2} size="lg" className="mt-5">
                    Latest from <GradientText>the team</GradientText>
                  </Heading>
                </div>
                <CtaLink href="/blog" variant="outline" size="md" className="self-start sm:self-auto">
                  All articles
                </CtaLink>
              </Reveal>
              <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {latest.map((post, i) => (
                  <PostCard key={post._id} post={post} delay={i * 0.06} />
                ))}
              </div>
            </Container>
          </section>
        ) : null}

        <Contact />
      </main>
      <Footer />
    </>
  );
}
