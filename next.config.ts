import type { NextConfig } from "next";
import { legacyRedirects } from "./lib/legacy-redirects";
import { securityHeaders, studioSecurityHeaders } from "./lib/security-headers";

const nextConfig: NextConfig = {
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Later entries win: the Studio gets its own, looser CSP.
      { source: "/studio", headers: studioSecurityHeaders },
      { source: "/studio/:path*", headers: studioSecurityHeaders },
    ];
  },
  async redirects() {
    return legacyRedirects;
  },
  images: {
    // Next's default list ends at 3840, which is also the fallback `src`
    // crawlers fetch, so they flagged screenshots as over 100 kB. No layout
    // renders an image wider than ~1300 CSS px, so 2048 still covers 2x
    // (retina) screens.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/**",
      },
      // YouTube thumbnails for the click-to-play video facade.
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/**",
      },
    ],
  },
};

export default nextConfig;
