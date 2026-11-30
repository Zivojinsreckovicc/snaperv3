"use client";

import type { CSSProperties } from "react";
import { usePathname } from "next/navigation";
import { WhatsappLogo } from "@phosphor-icons/react";
import { siteConfig } from "@/lib/site";

/**
 * Site-wide floating WhatsApp shortcut, bottom-right. A glass pill matching
 * the nav, with the label sliding out on hover or keyboard focus (touch
 * devices just get the round button). Hidden inside the embedded Studio.
 */
export function WhatsAppButton() {
  const pathname = usePathname();
  if (pathname?.startsWith("/studio")) return null;

  return (
    <a
      href={siteConfig.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Text us on WhatsApp at ${siteConfig.phone} (opens in a new tab)`}
      style={{ "--enter-delay": "0.8s" } as CSSProperties}
      className="liquid-glass group animate-enter fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex h-14 items-center rounded-full border border-border/70 p-1.5 transition-transform duration-300 ease-[var(--ease-spring)] hover:-translate-y-0.5 focus-visible:outline-offset-4 print:hidden sm:bottom-6 sm:right-6"
    >
      <span
        aria-hidden="true"
        className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium text-foreground opacity-0 transition-all duration-500 ease-[var(--ease-expo)] group-hover:max-w-[12rem] group-hover:pl-4 group-hover:pr-3 group-hover:opacity-100 group-focus-visible:max-w-[12rem] group-focus-visible:pl-4 group-focus-visible:pr-3 group-focus-visible:opacity-100"
      >
        Text us on WhatsApp
      </span>
      <span
        aria-hidden="true"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_20px_-6px_rgba(37,211,102,0.75)] transition-transform duration-500 ease-[var(--ease-spring)] group-hover:scale-105"
      >
        <WhatsappLogo weight="fill" className="h-6 w-6" />
      </span>
    </a>
  );
}
