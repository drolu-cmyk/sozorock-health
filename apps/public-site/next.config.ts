import type { NextConfig } from "next";
import path from "node:path";
import { heldPages } from "./app/_site/pages.ts";

const scriptPolicy = process.env.NODE_ENV === "development"
  ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
  : "script-src 'self' 'unsafe-inline'";
const contentSecurityPolicy = `default-src 'self'; ${scriptPolicy}; worker-src 'self' blob:; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; media-src 'self' blob:; connect-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'`;

const foundation = "https://www.sozorockfoundation.org";
const reports = {
  "rural-equity-blueprint-volume-1": "rebs-v1-2025",
  "rethinking-rural-governance-volume-1": "rrg-v1-2025",
  "health-systems-assurance-volume-1": "hsa-v1-2026",
  "health-systems-assurance": "hsa-v1-2026",
  "economic-outlook-december-2026": "economic-outlook-december-2026",
  "economic-outlook-october-2026": "economic-outlook-october-2026",
};

const nextConfig: NextConfig = {
  // Send each title and description in the first HTML, for every reader and search engine.
  htmlLimitedBots: /.*/,
  poweredByHeader: false,
  // Bound build concurrency and Webpack memory without skipping validation.
  experimental: { webpackMemoryOptimizations: true, cpus: 2 },
  images: {
    // Public images are trusted static assets. Amplify serves them directly,
    // so the production runtime does not need Next's optional Sharp/libvips
    // image optimizer or the /_next/image transformation route.
    unoptimized: true,
  },
  outputFileTracingRoot: path.join(process.cwd(), "../.."),
  // Server routes read configuration from process.env. The Amplify build
  // writes a server-only .env.production file; values are deliberately not
  // mapped through nextConfig.env, which would expose them to browser code.
  outputFileTracingIncludes: {
    "/review/partner-evidence/download/*": [
      "../../output/pdf/milestone-6/*.pdf",
    ],
  },
  async redirects() {
    return [
      // Addresses from the earlier site. A #section in an old link carries over to the new page.
      { source: "/about", destination: "/", permanent: true },
      { source: "/work", destination: "/", permanent: true },
      { source: "/interest", destination: "/primary-care-access#register", permanent: true },
      // Spanish pages waiting for a fluent reader. Temporary, so the addresses can open again.
      ...heldPages.map(({ from, to }) => ({ source: from, destination: to, permanent: false })),
      // Reports are free on the Foundation site, with no sign-up. Links already sent by email still open here.
      { source: "/publications", destination: `${foundation}/publications`, permanent: true },
      ...Object.entries(reports).flatMap(([slug, address]) =>
        [`/publications/${slug}`, `/publications/${slug}/access`].map((source) => ({
          source,
          destination: `${foundation}/publication/${address}`,
          permanent: true,
        })),
      ),
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.health.sozorockfoundation.org" }],
        destination: "https://health.sozorockfoundation.org/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/es",
        headers: [{ key: "Content-Language", value: "es-US" }],
      },
      {
        source: "/es/:path*",
        headers: [{ key: "Content-Language", value: "es-US" }],
      },
      { source: "/(.*)", headers: [
        { key: "Content-Security-Policy", value: contentSecurityPolicy },
        { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "browsing-topics=(), camera=(), geolocation=(), microphone=(self), payment=(), usb=()" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
      ] },
      {
        source: "/site/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        source: "/publications/verify",
        headers: [{ key: "Referrer-Policy", value: "same-origin" }],
      },
      {
        source: "/api/publications/:path*",
        headers: [{ key: "Referrer-Policy", value: "no-referrer" }],
      },
      {
        source: "/api/evidence/v1/workspace-share",
        headers: [{ key: "Referrer-Policy", value: "no-referrer" }],
      },
    ];
  },
};

export default nextConfig;
