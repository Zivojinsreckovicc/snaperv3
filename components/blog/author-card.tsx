import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "@phosphor-icons/react/ssr";
import { Reveal } from "@/components/motion/reveal";
import { Eyebrow, GradientText } from "@/components/ui";
import { SocialIcon } from "./author-social-icon";
import type { AuthorProfile } from "@/lib/authors";
import { siteConfig } from "@/lib/site";

/** Specialty chips shown before collapsing the rest into "+N more". */
const VISIBLE_SKILLS = 4;

/**
 * Roster entry on the /authors index: a framed portrait beside the author's
 * name, positioning line, highlight rail and top specialties. The whole card
 * links to the profile through a full-bleed overlay link, so the social links
 * can sit above it as their own targets (links can't nest). `reverse` mirrors
 * the layout on large screens so a stacked roster alternates like a spread.
 */
export function AuthorCard({
  author,
  index,
  articleCount,
  reverse = false,
  priority = false,
}: {
  author: AuthorProfile;
  /** Zero-based position in the roster; rendered as "01", "02"... */
  index: number;
  /** Published posts by this author (0 hides the count). */
  articleCount: number;
  reverse?: boolean;
  priority?: boolean;
}) {
  const [firstName, ...restName] = author.name.split(" ");
  const lastName = restName.join(" ");
  const extraSkills = author.expertise.length - VISIBLE_SKILLS;

  return (
    <Reveal>
      <article className="group relative grid gap-3 overflow-hidden rounded-[2rem] border border-border bg-card p-3 shadow-soft transition-all duration-500 ease-[var(--ease-quart)] hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow sm:rounded-[2.5rem] sm:p-4 lg:grid-cols-12">
        {/* Card-wide profile link: z-[1] sits over the content, under the socials. */}
        <Link
          href={`/authors/${author.slug}`}
          aria-label={`View ${author.name}'s profile`}
          className="absolute inset-0 z-[1] rounded-[inherit] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        />

        {/* Portrait */}
        <div
          className={`relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-muted sm:aspect-[16/11] sm:rounded-[2rem] lg:col-span-5 lg:aspect-auto lg:min-h-[36rem] ${
            reverse ? "lg:order-2" : ""
          }`}
        >
          {author.image ? (
            <Image
              src={author.image}
              alt={author.imageAlt ?? `${author.name}, ${author.role} at ${siteConfig.name}`}
              title={author.imageTitle}
              fill
              priority={priority}
              sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 100vw"
              className="object-cover object-[50%_15%] transition-transform duration-700 ease-[var(--ease-quart)] group-hover:scale-[1.04]"
            />
          ) : (
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[linear-gradient(150deg,var(--color-brand-500),var(--color-brand-800))]">
              <div
                aria-hidden="true"
                className="absolute h-[70%] w-[70%] rounded-full border border-white/15 transition-transform duration-700 ease-[var(--ease-quart)] group-hover:scale-110"
              />
              <div
                aria-hidden="true"
                className="absolute h-[105%] w-[105%] rounded-full border border-white/10"
              />
              <span className="relative font-display text-[clamp(5rem,14vw,9rem)] font-semibold leading-none tracking-[-0.06em] text-white">
                {author.initials}
              </span>
            </div>
          )}

          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent"
          />
          <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/30 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md sm:bottom-6 sm:left-6">
            <MapPin weight="fill" className="h-3.5 w-3.5 text-brand-300" />
            {author.location}
          </span>
          {author.socials.length > 0 ? (
            <div className="absolute right-4 top-4 z-[2] flex gap-2 sm:right-6 sm:top-6">
              {author.socials.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${author.name} on ${social.label} (opens in a new tab)`}
                  title={`${author.name} on ${social.label}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/30 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-colors duration-300 hover:border-white hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <SocialIcon label={social.label} className="h-3.5 w-3.5" />
                  {social.label}
                </a>
              ))}
            </div>
          ) : null}
        </div>

        {/* Details */}
        <div
          className={`relative flex flex-col px-3 pb-4 pt-6 sm:px-6 sm:pb-6 sm:pt-8 lg:col-span-7 lg:px-12 lg:py-12 xl:px-14 ${
            reverse ? "lg:order-1" : ""
          }`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-3 font-display text-[clamp(3.5rem,8vw,7rem)] font-semibold leading-none tracking-[-0.06em] text-accent/10 transition-colors duration-500 group-hover:text-accent/20 sm:right-6 sm:top-6 lg:right-10 lg:top-10"
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <Eyebrow>{author.role}</Eyebrow>
          <h2 className="mt-4 pr-16 font-display text-[clamp(2.5rem,5.5vw,4.75rem)] font-semibold leading-[0.92] tracking-[-0.05em] text-foreground">
            {lastName ? (
              <>
                <span className="block">{firstName}</span>
                <GradientText className="block pb-[0.08em]">{lastName}</GradientText>
              </>
            ) : (
              author.name
            )}
          </h2>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            {author.tagline}
          </p>

          {/* Too narrow for three labelled columns on phones; the chips carry it. */}
          <dl className="mt-8 hidden grid-cols-3 border-y border-border/80 py-5 sm:grid">
            {author.highlights.map((item, i) => (
              <div
                key={item.label}
                className={`min-w-0 ${i > 0 ? "border-l border-border/80 pl-4 sm:pl-6" : "pr-4 sm:pr-6"}`}
              >
                <dt className="truncate text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground sm:text-xs">
                  {item.label}
                </dt>
                <dd className="mt-2 font-display text-sm font-semibold text-foreground sm:text-base">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          <ul aria-label="Specialties" className="mt-7 flex flex-wrap gap-2 sm:mt-6">
            {author.expertise.slice(0, VISIBLE_SKILLS).map((skill) => (
              <li
                key={skill}
                className="rounded-pill border border-border-strong px-3 py-1.5 text-xs font-medium text-muted-foreground"
              >
                {skill}
              </li>
            ))}
            {extraSkills > 0 ? (
              <li className="rounded-pill border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent">
                +{extraSkills} more
              </li>
            ) : null}
          </ul>

          <div className="mt-auto flex items-center justify-between gap-4 pt-8 sm:pt-10">
            <p className="text-sm text-muted-foreground">
              {articleCount > 0 ? (
                <>
                  <span className="font-display text-base font-semibold text-foreground">
                    {articleCount}
                  </span>{" "}
                  article{articleCount === 1 ? "" : "s"} on the blog
                </>
              ) : (
                siteConfig.name
              )}
            </p>
            <span
              aria-hidden="true"
              className="inline-flex shrink-0 items-center gap-3 text-sm font-medium text-foreground"
            >
              <span className="hidden sm:inline">View profile</span>
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong transition-all duration-300 ease-[var(--ease-spring)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-transparent group-hover:bg-accent group-hover:text-white"
              >
                <ArrowUpRight weight="bold" className="h-4 w-4" />
              </span>
            </span>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
