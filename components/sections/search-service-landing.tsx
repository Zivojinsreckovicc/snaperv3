import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChartLineUp,
  Check,
  Code,
  Gauge,
  LinkSimple,
  MagnifyingGlass,
  MapPin,
  PencilSimpleLine,
  Quotes,
  Robot,
  ShieldCheck,
  Target,
  TreeStructure,
  TrendUp,
  X,
} from "@phosphor-icons/react/ssr";
import type { Icon } from "@phosphor-icons/react";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/sections/contact-form";
import { Faq } from "@/components/sections/faq";
import {
  Badge,
  Container,
  Eyebrow,
  GradientText,
  Heading,
  Lead,
  Section,
} from "@/components/ui";
import { CtaLink } from "@/components/ui/cta-link";
import { HeroBackdrop } from "@/components/visuals/hero-backdrop";
import type { AuthorProfile } from "@/lib/authors";
import type {
  SearchServiceIcon,
  SearchServicePage,
} from "@/lib/search-services";
import { siteConfig } from "@/lib/site";

/**
 * Service landing for the search-visibility offers (SEO and GEO). Same visual
 * language as the SaaS landing; all copy comes from lib/search-services.ts.
 *
 * Section order is built for search intent first: a direct definition
 * near the top (easy for Google and AI tools to quote), then problems,
 * services, the technical detail, proof + a named expert (EEAT), process,
 * fit, the free-audit offer and the FAQ.
 */

const icons: Record<SearchServiceIcon, Icon> = {
  search: MagnifyingGlass,
  target: Target,
  gauge: Gauge,
  code: Code,
  pencil: PencilSimpleLine,
  link: LinkSimple,
  map: MapPin,
  chart: ChartLineUp,
  robot: Robot,
  quote: Quotes,
  shield: ShieldCheck,
  tree: TreeStructure,
};

const AUDIT_ID = "free-audit";

function formatReviewed(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}

function AuthorAvatar({ author, size }: { author: AuthorProfile; size: number }) {
  return author.image ? (
    <Image
      src={author.avatar ?? author.image}
      alt={author.imageAlt ?? author.name}
      title={author.imageTitle}
      width={size}
      height={size}
      className="shrink-0 rounded-full object-cover"
      style={{ width: size, height: size }}
    />
  ) : (
    <span
      aria-hidden="true"
      className="flex shrink-0 items-center justify-center rounded-full border border-accent/25 bg-accent/10 font-display font-semibold text-accent"
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {author.initials}
    </span>
  );
}

function Hero({ page, author }: { page: SearchServicePage; author: AuthorProfile }) {
  const { hero } = page;
  return (
    <section className="relative isolate overflow-hidden border-b border-border bg-background pb-16 pt-32 sm:pb-20 sm:pt-40 lg:min-h-[46rem] lg:pb-24">
      <HeroBackdrop />
      <Container className="relative">
        <nav
          aria-label="Breadcrumb"
          className="mb-10 flex flex-wrap items-center gap-2 text-sm text-muted-foreground"
        >
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/services" className="transition-colors hover:text-foreground">
            Services
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-foreground">{page.name}</span>
        </nav>

        <Reveal>
          <div className="max-w-4xl">
            <Eyebrow dot>{hero.eyebrow}</Eyebrow>
            <Heading
              as={1}
              size="display"
              className="mt-6 max-w-4xl text-[clamp(2.6rem,6vw,5.25rem)]"
            >
              {hero.title} <GradientText>{hero.titleAccent}</GradientText>
            </Heading>
            <Lead className="mt-7 max-w-2xl">{hero.lead}</Lead>
            <div className="mt-9">
              <CtaLink href={`#${AUDIT_ID}`} size="lg">
                {hero.cta}
              </CtaLink>
            </div>
            <p className="mt-5 text-sm text-muted-foreground">{hero.ctaNote}</p>

            {/* Visible byline: who wrote this and when it was last checked. */}
            <div className="mt-10 flex items-center gap-3 text-sm text-muted-foreground">
              <AuthorAvatar author={author} size={36} />
              <p>
                Written by{" "}
                <Link
                  href={`/authors/${author.slug}`}
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                  {author.name}
                </Link>
                , {author.role}
                <span aria-hidden="true"> · </span>
                <span className="whitespace-nowrap">
                  Updated{" "}
                  <time dateTime={page.dateModified}>
                    {formatReviewed(page.dateModified)}
                  </time>
                </span>
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <ul className="mt-14 grid max-w-5xl gap-x-8 gap-y-3 border-t border-border/70 pt-6 sm:grid-cols-3 lg:mt-16">
            {hero.trustPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
              >
                <Check weight="bold" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                {point}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

function ShortAnswer({ page }: { page: SearchServicePage }) {
  const { answer } = page;
  return (
    <Section>
      <Container className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <Reveal>
          <Eyebrow>{answer.eyebrow}</Eyebrow>
          <Heading as={2} size="xl" className="mt-5">
            {answer.heading}
          </Heading>
          <div className="mt-6 space-y-5">
            {answer.paragraphs.map((p) => (
              <p
                key={p.slice(0, 32)}
                className="text-pretty text-lg leading-relaxed text-muted-foreground"
              >
                {p}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <dl className="divide-y divide-border rounded-card border border-border bg-card shadow-soft">
            {answer.keyPoints.map((point, index) => (
              <div key={point.title} className="flex gap-5 p-6">
                <span className="font-display text-sm font-semibold tracking-[0.18em] text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <dt className="font-display text-lg font-semibold text-foreground">
                    {point.title}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {point.desc}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </Section>
  );
}

function Problems({ page }: { page: SearchServicePage }) {
  const { problems } = page;
  return (
    <Section surface="subtle" className="overflow-hidden">
      <Container>
        <Reveal className="max-w-3xl">
          <Badge variant="muted">{problems.badge}</Badge>
          <Heading as={2} size="xl" className="mt-5">
            {problems.heading}
          </Heading>
          <Lead className="mt-5">{problems.lead}</Lead>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {problems.items.map(({ icon, title, desc }, index) => {
            const ItemIcon = icons[icon];
            return (
              <Reveal key={title} delay={index * 0.07}>
                <article className="h-full rounded-card border border-border bg-card p-7 shadow-soft">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                    <ItemIcon weight="light" className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-foreground">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {desc}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

function Services({ page }: { page: SearchServicePage }) {
  const { services } = page;
  return (
    <Section>
      <Container>
        <Reveal className="max-w-3xl">
          <Eyebrow>{services.eyebrow}</Eyebrow>
          <Heading as={2} size="xl" className="mt-5">
            {services.heading}
          </Heading>
          <Lead className="mt-5">{services.lead}</Lead>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map(({ icon, title, desc }, index) => {
            const ItemIcon = icons[icon];
            return (
              <Reveal key={title} delay={(index % 3) * 0.06}>
                <article className="group h-full rounded-card border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow">
                  <div className="flex items-center justify-between">
                    <ItemIcon weight="light" className="h-6 w-6 text-accent" />
                    <span className="text-xs font-semibold tracking-[0.18em] text-accent/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-7 font-display text-lg font-semibold tracking-tight text-foreground">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {desc}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

function Technical({ page }: { page: SearchServicePage }) {
  const { technical } = page;
  return (
    <Section surface="subtle">
      <Container>
        <Reveal className="max-w-3xl">
          <Eyebrow>{technical.eyebrow}</Eyebrow>
          <Heading as={2} size="xl" className="mt-5">
            {technical.heading}
          </Heading>
          <Lead className="mt-5">{technical.lead}</Lead>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {technical.items.map((item, index) => (
            <Reveal key={item.term} delay={(index % 2) * 0.06}>
              <article className="flex h-full flex-col rounded-card border border-border bg-card p-6 shadow-soft sm:p-7">
                <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                  {item.term}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.plain}
                </p>
                <p className="mt-5 flex items-start gap-3 border-t border-border pt-5 text-sm leading-relaxed text-foreground">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/12 text-accent">
                    <Check weight="bold" className="h-3 w-3" />
                  </span>
                  <span>
                    <span className="font-medium">What we do: </span>
                    {item.check}
                  </span>
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function Proof({ page, author }: { page: SearchServicePage; author: AuthorProfile }) {
  const { proof } = page;
  return (
    <Section>
      <Container>
        <Reveal className="max-w-3xl">
          <Eyebrow>{proof.eyebrow}</Eyebrow>
          <Heading as={2} size="xl" className="mt-5">
            {proof.heading}
          </Heading>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {/* Client result */}
          <Reveal>
            <article className="flex h-full flex-col rounded-card border border-accent/25 bg-card p-7 shadow-glow">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                {proof.resultLabel}
              </p>
              <p className="mt-5 flex items-center gap-3 font-display text-4xl font-semibold tracking-tight text-foreground">
                <TrendUp weight="bold" className="h-8 w-8 shrink-0 text-accent" />
                {proof.resultValue}
              </p>
              <p className="mt-2 text-sm font-medium text-foreground">
                {proof.resultClient}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {proof.resultText}
              </p>
            </article>
          </Reveal>

          {/* Named expert */}
          <Reveal delay={0.07}>
            <article className="flex h-full flex-col rounded-card border border-border bg-card p-7 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Your SEO lead
              </p>
              <div className="mt-5 flex items-center gap-4">
                <AuthorAvatar author={author} size={56} />
                <div>
                  <p className="font-display text-lg font-semibold text-foreground">
                    {author.name}
                  </p>
                  <p className="text-sm text-muted-foreground">{author.role}</p>
                </div>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                {author.tagline}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {author.expertise.slice(0, 5).map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
              <Link
                href={`/authors/${author.slug}`}
                className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-accent transition-colors hover:text-brand-400"
              >
                View full profile
                <ArrowRight weight="bold" className="h-4 w-4" />
              </Link>
            </article>
          </Reveal>

          {/* How we work */}
          <Reveal delay={0.14}>
            <article className="h-full rounded-card border border-border bg-card p-7 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                How we work
              </p>
              <ul className="mt-5 space-y-5">
                {proof.principles.map((p) => (
                  <li key={p.title} className="flex items-start gap-3">
                    <ShieldCheck
                      weight="light"
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                    />
                    <div>
                      <p className="text-sm font-medium text-foreground">{p.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {p.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

function Process({ page }: { page: SearchServicePage }) {
  const { process } = page;
  return (
    <Section surface="subtle">
      <Container>
        <Reveal className="max-w-3xl">
          <Eyebrow>{process.eyebrow}</Eyebrow>
          <Heading as={2} size="xl" className="mt-5">
            {process.heading}
          </Heading>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.06}>
              <article className="h-full rounded-card border border-border bg-card p-6 shadow-soft">
                <span className="font-display text-sm font-semibold tracking-[0.18em] text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 font-display text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {step.desc}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function Fit({ page }: { page: SearchServicePage }) {
  const { fit } = page;
  return (
    <Section>
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow dot className="justify-center">
            A good fit matters
          </Eyebrow>
          <Heading as={2} size="xl" className="mt-5">
            {fit.heading}
          </Heading>
          <Lead className="mx-auto mt-5">{fit.lead}</Lead>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <article className="h-full rounded-card border border-accent/25 bg-card p-7 shadow-glow sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                This is for you if
              </p>
              <ul className="mt-6 space-y-4">
                {fit.forYou.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-foreground"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/12 text-accent">
                      <Check weight="bold" className="h-3 w-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-7 border-t border-border pt-6">
                <CtaLink href={`#${AUDIT_ID}`} size="md">
                  {page.hero.cta}
                </CtaLink>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="h-full rounded-card border border-border bg-card p-7 shadow-soft sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Probably not the right time if
              </p>
              <ul className="mt-6 space-y-4">
                {fit.notYet.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                      <X weight="bold" className="h-3 w-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
                {fit.note}
              </p>
            </article>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

function AuditOffer({ page }: { page: SearchServicePage }) {
  const { audit } = page;
  return (
    <Section id={AUDIT_ID} surface="subtle" className="overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-full bg-radial-glow opacity-80"
      />
      <Container className="relative">
        <div className="grid gap-12 rounded-[1.75rem] border border-accent/25 bg-card p-7 shadow-glow sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:p-12">
          <Reveal>
            <Badge variant="accent">{audit.badge}</Badge>
            <Heading as={2} size="lg" className="mt-5">
              {audit.heading}
            </Heading>
            <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground">
              {audit.body}
            </p>

            <ul className="mt-7 space-y-3">
              {audit.includes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-foreground">
                  <Check weight="bold" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-8 border-t border-border pt-6 text-sm text-muted-foreground">
              {audit.footnote}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div>
              <p className="mb-4 text-sm font-medium text-foreground">
                {audit.formHeading}
              </p>
              <ContactForm
                subject={audit.formSubject}
                submitLabel={audit.submitLabel}
                messageLabel={audit.messageLabel}
                messagePlaceholder={audit.messagePlaceholder}
              />
              <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
                We reply within one business day. Your details are only used to
                review and respond to your request. You can also email{" "}
                <a
                  href={"mailto:" + siteConfig.email}
                  className="text-foreground underline underline-offset-4"
                >
                  {siteConfig.email}
                </a>
                .
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

function Related({ page }: { page: SearchServicePage }) {
  return (
    <Section className="border-t border-border">
      <Container>
        <Reveal>
          <Eyebrow>Keep exploring</Eyebrow>
          <Heading as={2} size="md" className="mt-4">
            Related services
          </Heading>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {page.related.map((item, index) => (
            <Reveal key={item.href} delay={index * 0.06}>
              <Link
                href={item.href}
                className="group flex h-full flex-col rounded-card border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-accent/40"
              >
                <span className="font-display text-lg font-semibold text-foreground">
                  {item.title}
                </span>
                <span className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.desc}
                </span>
                <ArrowRight
                  weight="bold"
                  aria-hidden="true"
                  className="mt-5 h-4 w-4 text-accent transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function SearchServiceLanding({
  page,
  author,
}: {
  page: SearchServicePage;
  author: AuthorProfile;
}) {
  return (
    <>
      <Hero page={page} author={author} />
      <ShortAnswer page={page} />
      <Problems page={page} />
      <Services page={page} />
      <Technical page={page} />
      <Proof page={page} author={author} />
      <Process page={page} />
      <Fit page={page} />
      <AuditOffer page={page} />
      <Faq
        items={page.faqs}
        heading={page.faqHeading}
        intro={page.faqIntro}
      />
      <Related page={page} />
    </>
  );
}
