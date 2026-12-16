import Image from "next/image";
import { cn } from "@/lib/utils";

type PhoneFrameProps = {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  /**
   * For website captures: draw an iOS status bar in this colour above the
   * page (use the colour of the page's top edge). Omit for app screens that
   * already include their own status bar.
   */
  statusBar?: string;
  className?: string;
};

/*
 * Proportions follow a current Pro-size iPhone (393 x 852 pt screen). All
 * measurements are in container-query units of the device's own width, so
 * the mockup scales as one piece at any size.
 */
const TITANIUM =
  "linear-gradient(140deg,#56565b 0%,#1f1f21 20%,#3d3d41 46%,#161618 70%,#4a4a4f 100%)";
const FRAME_SHADOW = [
  "inset 0 0 0 0.22cqw rgba(255,255,255,0.16)",
  "inset 0 0.5cqw 0.8cqw rgba(255,255,255,0.10)",
  "0 0 0 0.15cqw rgba(0,0,0,0.6)",
  "0 1.5cqw 3cqw rgba(0,0,0,0.22)",
  "0 12cqw 22cqw -6cqw rgba(0,0,0,0.5)",
].join(",");
const BUTTON =
  "absolute w-[0.95cqw] bg-[linear-gradient(90deg,#1c1c1e,#4b4b50_50%,#1c1c1e)]";

/** Relative luminance check for picking status bar ink. */
function isLight(hex: string) {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.6;
}

function StatusBar({ color }: { color: string }) {
  const ink = isLight(color) ? "#0a0a0a" : "#ffffff";
  return (
    <div
      aria-hidden="true"
      className="relative flex h-[12.4cqw] shrink-0 items-center justify-between pl-[9cqw] pr-[6.6cqw] pt-[1.2cqw]"
      style={{ backgroundColor: color, color: ink }}
    >
      <span className="text-[3.9cqw] font-semibold leading-none tracking-[-0.02em]">
        9:41
      </span>
      <span className="flex items-center gap-[1.4cqw]">
        {/* Signal */}
        <svg viewBox="0 0 18 12" className="h-[2.75cqw] w-auto" fill="currentColor">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        {/* Wi-Fi */}
        <svg viewBox="0 0 16 12" className="h-[2.75cqw] w-auto" fill="currentColor">
          <path d="M8 2.3c2.3 0 4.4.9 6 2.4l1.2-1.2A10.3 10.3 0 0 0 8 .6 10.3 10.3 0 0 0 .8 3.5L2 4.7a8.6 8.6 0 0 1 6-2.4Z" />
          <path d="M8 5.7c1.4 0 2.6.5 3.6 1.4l1.2-1.2A7 7 0 0 0 8 4a7 7 0 0 0-4.8 1.9L4.4 7.1A5.3 5.3 0 0 1 8 5.7Z" />
          <path d="M8 9c.6 0 1.1.2 1.5.6L8 11.3 6.5 9.6C6.9 9.2 7.4 9 8 9Z" />
        </svg>
        {/* Battery */}
        <svg viewBox="0 0 27 13" className="h-[2.9cqw] w-auto" fill="none">
          <rect
            x="0.5"
            y="0.5"
            width="23"
            height="12"
            rx="3.8"
            stroke="currentColor"
            strokeOpacity="0.4"
          />
          <rect x="2" y="2" width="20" height="9" rx="2.3" fill="currentColor" />
          <path
            d="M25 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z"
            fill="currentColor"
            fillOpacity="0.45"
          />
        </svg>
      </span>
    </div>
  );
}

/**
 * A realistic iPhone around a real screenshot: black titanium frame with an
 * edge highlight, side buttons, thin bezel, Dynamic Island, optional status
 * bar, screen glare and home indicator. Server component.
 */
export function PhoneFrame({
  src,
  alt,
  sizes = "(min-width: 1024px) 18vw, 45vw",
  priority = false,
  statusBar,
  className,
}: PhoneFrameProps) {
  const screen = (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className="object-cover object-top"
    />
  );

  return (
    <div className={cn("@container relative aspect-[1/2.067] w-full", className)}>
      {/* Side buttons sit behind the frame and show only at the edges. */}
      <span aria-hidden="true" className={cn(BUTTON, "-left-[0.6cqw] top-[20%] h-[4.4%] rounded-l-[0.6cqw]")} />
      <span aria-hidden="true" className={cn(BUTTON, "-left-[0.6cqw] top-[28%] h-[7.2%] rounded-l-[0.6cqw]")} />
      <span aria-hidden="true" className={cn(BUTTON, "-left-[0.6cqw] top-[37.5%] h-[7.2%] rounded-l-[0.6cqw]")} />
      <span aria-hidden="true" className={cn(BUTTON, "-right-[0.6cqw] top-[30%] h-[11%] rounded-r-[0.6cqw]")} />

      {/* Titanium frame */}
      <div
        className="absolute inset-0 rounded-[17.2cqw] p-[1.15cqw]"
        style={{ background: TITANIUM, boxShadow: FRAME_SHADOW }}
      >
        {/* Bezel */}
        <div className="h-full w-full rounded-[16cqw] bg-black p-[3.1cqw] shadow-[inset_0_0_0_0.25cqw_rgba(255,255,255,0.05)]">
          {/* Screen */}
          <div className="relative h-full w-full overflow-hidden rounded-[12.9cqw] bg-black">
            {statusBar ? (
              <div className="flex h-full flex-col">
                <StatusBar color={statusBar} />
                <div className="relative flex-1">{screen}</div>
              </div>
            ) : (
              screen
            )}

            {/* Dynamic Island with the camera lens */}
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-[2.5cqw] h-[8.6cqw] w-[29cqw] -translate-x-1/2 rounded-full bg-black"
            >
              <span className="absolute right-[2.6cqw] top-1/2 h-[3.2cqw] w-[3.2cqw] -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#30364f_0%,#0b0c12_55%,#000_100%)]" />
            </span>

            {/* Home indicator, with a faint edge so it reads on light pages */}
            <span
              aria-hidden="true"
              className="absolute bottom-[2.2cqw] left-1/2 h-[1.3cqw] w-[35cqw] -translate-x-1/2 rounded-full bg-white/90 shadow-[0_0_0_0.2cqw_rgba(0,0,0,0.12)]"
            />

            {/* Glass glare */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.13)_0%,rgba(255,255,255,0.04)_28%,transparent_42%)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
