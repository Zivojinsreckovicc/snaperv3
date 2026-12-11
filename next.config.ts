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
