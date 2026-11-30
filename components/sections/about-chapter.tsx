import { pad } from "@/components/ui/display-type";
import { cn } from "@/lib/utils";

/**
 * The About page reads as a story in chapters. Ids match the section ids;
 * labels reuse each section's original badge text.
 */
export const aboutChapters = [
  { id: "beginning", label: "Our beginning" },
  { id: "values", label: "Our values" },
  { id: "journey", label: "Our journey" },
  { id: "why-snaper", label: "Why choose Snaper" },
  { id: "lets-talk", label: "Let's talk" },
] as const;

export type AboutChapterId = (typeof aboutChapters)[number]["id"];

/** "01 —— Our beginning" chapter mark above each section heading. */
export function ChapterMark({
  id,
  className,
}: {
  id: AboutChapterId;
  className?: string;
}) {
  const index = aboutChapters.findIndex((c) => c.id === id);
  const chapter = aboutChapters[index];

  return (
    <p
      className={cn(
        "flex items-center gap-4 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-muted-foreground sm:text-xs",
        className
      )}
    >
      <span className="tabular-nums text-accent">{pad(index + 1)}</span>
      <span aria-hidden="true" className="h-px w-10 bg-border-strong" />
      <span>{chapter.label}</span>
    </p>
  );
}
