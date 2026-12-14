import { LinkSimple, LinkedinLogo } from "@phosphor-icons/react/ssr";

const icons = { LinkedIn: LinkedinLogo } as const;

/** Brand icon for an author social link, by its label; a link glyph otherwise. */
export function SocialIcon({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  const Icon = icons[label as keyof typeof icons] ?? LinkSimple;
  return <Icon weight="fill" aria-hidden="true" className={className} />;
}
