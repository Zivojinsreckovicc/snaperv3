/**
 * Security response headers for every route, applied from next.config.ts.
 * Kept identical in snaperv3 (.com) and snaperv3-rs (.rs): change both.
 *
 * The CSP is a static allowlist so pages stay statically generated and
 * CDN-cached. A nonce-based CSP would also stop injected inline scripts, but
 * Next.js can only add nonces to pages rendered on every request. So
 * script-src keeps 'unsafe-inline' (needed by the Next.js runtime, the theme
 * script and the GA init snippet) and the policy blocks scripts, frames,
 * plugins, <base> hijacking, form hijacking and framing from anywhere not
 * listed here.
 *
 * Adding a third-party tool? Add its hosts to the matching list below, or the
 * browser will block it (check the console for "Content-Security-Policy").
 */

const isDev = process.env.NODE_ENV === "development";
/** Vercel preview deployments load the Vercel toolbar (vercel.live). */
const isVercelPreview = process.env.VERCEL_ENV === "preview";

/**
 * Google Analytics 4, Google Tag Manager and Google Ads (conversions,
 * remarketing, enhanced conversions), per Google's CSP guide:
 * https://developers.google.com/tag-platform/security/guides/csp
 */
const google = {
  script: [
    "https://*.googletagmanager.com",
    "https://*.google-analytics.com",
    "https://*.googleadservices.com",
    "https://*.googlesyndication.com",
    "https://*.doubleclick.net",
    "https://*.google.com",
  ],
  connect: [
    "https://*.googletagmanager.com",
    "https://*.google-analytics.com",
    "https://*.analytics.google.com",
    "https://*.googleadservices.com",
    "https://*.googlesyndication.com",
    "https://*.doubleclick.net",
    "https://*.google.com",
  ],
  frame: [
    "https://*.googletagmanager.com",
    "https://*.doubleclick.net",
    "https://*.google.com",
  ],
};

/**
 * Google Ads also sends conversion and audience requests to the visitor's
 * local Google domain (www.google.<TLD>). Visitors from a country missing
 * here only lose that one ping; the main conversion still records via
 * google.com. Images are allowed from any https host, so only fetch/XHR
 * needs this list.
 */
const googleCountryDomains = [
  // Serbia and the region
  "rs", "ba", "me", "hr", "si", "mk", "al", "bg", "ro", "hu", "gr",
  // Rest of Europe
  "de", "at", "ch", "nl", "be", "fr", "it", "es", "pt", "pl", "cz", "sk",
  "co.uk", "ie", "se", "no", "dk", "fi", "lu", "com.cy", "com.mt",
  // Elsewhere
  "ca", "com.au", "co.nz", "ae", "com.sa", "co.il", "com.tr", "co.in",
  "com.sg", "co.za", "com.br", "com.mx",
].map((tld) => `https://*.google.${tld}`);

const cloudflareTurnstile = "https://challenges.cloudflare.com";

const videoEmbeds = [
  "https://www.youtube-nocookie.com",
  "https://www.youtube.com",
  "https://player.vimeo.com",
  "https://www.loom.com",
];

const vercelToolbar = isVercelPreview
  ? {
      script: ["https://vercel.live"],
      connect: ["https://vercel.live", "wss://ws-us3.pusher.com"],
      frame: ["https://vercel.live"],
      style: ["https://vercel.live"],
      font: ["https://vercel.live", "https://assets.vercel.com"],
    }
  : { script: [], connect: [], frame: [], style: [], font: [] };

function serialize(directives: Record<string, string[]>): string {
  return Object.entries(directives)
    .map(([name, values]) => [name, ...values].join(" ").trim())
    .join("; ");
}

/** Content-Security-Policy for the public site. */
export const contentSecurityPolicy = serialize({
  "default-src": ["'self'"],
  "script-src": [
    "'self'",
    "'unsafe-inline'",
    ...(isDev ? ["'unsafe-eval'"] : []),
    ...google.script,
    cloudflareTurnstile,
    // YouTube IFrame Player API (click-to-play brand film)
    "https://www.youtube.com",
    ...vercelToolbar.script,
  ],
  "style-src": ["'self'", "'unsafe-inline'", ...vercelToolbar.style],
  "img-src": ["'self'", "data:", "blob:", "https:"],
  "font-src": ["'self'", "data:", ...vercelToolbar.font],
  "media-src": ["'self'", "blob:", "https://cdn.sanity.io"],
  "connect-src": [
    "'self'",
    ...google.connect,
    ...googleCountryDomains,
    cloudflareTurnstile,
    ...(isDev ? ["ws:"] : []),
    ...vercelToolbar.connect,
  ],
  "frame-src": [
    "'self'",
    ...google.frame,
    cloudflareTurnstile,
    ...videoEmbeds,
    ...vercelToolbar.frame,
  ],
  "worker-src": ["'self'", "blob:"],
  "manifest-src": ["'self'"],
  "object-src": ["'none'"],
  "base-uri": ["'self'"],
  "form-action": ["'self'"],
  "frame-ancestors": ["'self'"],
  ...(isDev ? {} : { "upgrade-insecure-requests": [] }),
});

/**
 * Looser CSP for the embedded Sanity Studio (/studio, .com only). The Studio
 * sits behind Sanity login, talks to the Sanity API over https and
 * websockets, and shows avatars and assets from many hosts.
 */
export const studioContentSecurityPolicy = serialize({
  "default-src": ["'self'"],
  "script-src": [
    "'self'",
    "'unsafe-inline'",
    "'unsafe-eval'",
    // Studio runtime modules (bridge.js, auto-updates)
    "https://*.sanity-cdn.com",
    // GA loads from the root layout on every route
    ...google.script,
  ],
  "style-src": ["'self'", "'unsafe-inline'"],
  "img-src": ["'self'", "data:", "blob:", "https:"],
  "font-src": ["'self'", "data:", "https:"],
  "media-src": ["'self'", "blob:", "https:"],
  "connect-src": [
    "'self'",
    "https://*.sanity.io",
    "wss://*.sanity.io",
    "https://*.sanity-cdn.com",
    ...google.connect,
  ],
  "frame-src": ["'self'", "https:"],
  "worker-src": ["'self'", "blob:"],
  "object-src": ["'none'"],
  "base-uri": ["'self'"],
  "frame-ancestors": ["'self'"],
});

/**
 * Browser features the site never uses, switched off for the page and any
 * frame inside it. Ad-related features (attribution-reporting,
 * browsing-topics, join-ad-interest-group, run-ad-auction) are deliberately
 * left at their defaults so Google Ads measurement keeps working.
 */
const permissionsPolicy = [
  "camera=()",
  "microphone=()",
  "geolocation=()",
  "payment=()",
  "usb=()",
  "serial=()",
  "hid=()",
  "bluetooth=()",
  "midi=()",
  "display-capture=()",
  "idle-detection=()",
  "xr-spatial-tracking=()",
].join(", ");

type Header = { key: string; value: string };

/** Headers for every route. */
export const securityHeaders: Header[] = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  // Stop browsers from guessing content types (MIME sniffing).
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Legacy clickjacking guard; frame-ancestors covers modern browsers.
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // Full URL on same-site navigation, origin only to other sites.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: permissionsPolicy },
  // Isolates the window from cross-site pages it opens or is opened by,
  // while popups (e.g. sign-in) still work.
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  // The old XSS auditor caused more holes than it closed; OWASP recommends
  // turning it off explicitly and relying on the CSP.
  { key: "X-XSS-Protection", value: "0" },
];

/** Overrides for the embedded Studio; listed after `securityHeaders`. */
export const studioSecurityHeaders: Header[] = [
  { key: "Content-Security-Policy", value: studioContentSecurityPolicy },
];
