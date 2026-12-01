import Image from "next/image";
import { MapPin } from "@phosphor-icons/react/ssr";
import { ScrollLit } from "@/components/motion/scroll-lit";
import { Container } from "@/components/ui";
import { ChapterMark } from "./about-chapter";

/** Chapter 01: heading, establishing shot, the story, then the moral. */
export function AboutBeginning() {
  return (
    <section
      id="beginning"
      aria-labelledby="beginning-heading"
      className="relative bg-background py-24 sm:py-32"
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4 lg:pt-4">
            <ChapterMark id="beginning" />
          </div>
          <h2
            id="beginning-heading"
            className="text-balance font-display text-[clamp(2.5rem,6vw,6.5rem)] font-semibold leading-[0.98] tracking-[-0.045em] lg:col-span-8"
          >
            How it all <span className="text-gradient">started.</span>
          </h2>
        </div>

        <figure className="mt-14 lg:mt-20">
          <div className="photo-open relative aspect-[4/3] w-full overflow-hidden rounded-[1.25rem] sm:aspect-[16/9]">
            <Image
              src="/imgs/sava-river.webp"
              alt="The Sava River in Belgrade, seen from Kalemegdan Fortress"
              fill
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent"
            />
          </div>
          <figcaption className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin weight="fill" className="h-4 w-4 text-accent" />
            Belgrade, Serbia, where Snaper Digital is based today.
          </figcaption>
        </figure>

        <div className="mt-16 grid lg:mt-24 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-8 lg:col-span-7 lg:col-start-5">
            <p className="text-pretty text-xl font-medium leading-[1.55] tracking-[-0.01em] text-foreground sm:text-2xl">
              It all started in a quiet apartment in a small town in Serbia. No
              investors. No big team. Just a laptop, a few ideas, and a
              restlessness that wouldn&apos;t let us stop. We worked late into
              the night while the world slept, rewriting code like we were
              rewriting our own path, learning not from books, but from
              mistakes.
            </p>
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              We weren&apos;t chasing success. We were chasing a feeling, that
              something made sense. That a client, somewhere far away, would
              click their new site and say:{" "}
              <span className="font-medium text-foreground">
                &ldquo;This is me.&rdquo;
              </span>{" "}
              And that&apos;s still how we work. Now with more knowledge, more
              tools, but the same mindset.
            </p>
          </div>
        </div>

        <div className="mt-24 border-t border-border-strong pt-14 lg:mt-32 lg:pt-20">
          <ScrollLit
            text="Snaper isn't just a company. Snaper is the belief that you can build something out of nothing, if you care enough."
            className="max-w-5xl text-balance font-display text-[clamp(2rem,4.6vw,4.5rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-foreground"
          />
        </div>
      </Container>
    </section>
  );
}
