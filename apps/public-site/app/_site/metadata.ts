import type { Metadata } from "next";
import { sitePages, type SitePageName } from "./pages.ts";

const image = { url: "/social/share.jpg", width: 1200, height: 630, alt: "Good health should be close to home. SozoRock® Health" };

export function siteMetadata(name: SitePageName): Metadata {
  const page = sitePages[name];
  const title = `${page.title} | SozoRock® Health`;
  const other = page.alt ? sitePages[page.alt as SitePageName] : undefined;
  const english = page.lang === "en" ? page : other;
  const languages = other && english ? { en: english.path, es: (page.lang === "es" ? page : other).path, "x-default": english.path } : undefined;
  return {
    title: { absolute: title },
    description: page.description,
    alternates: { canonical: page.path, languages },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    openGraph: { type: "website", siteName: "SozoRock® Health", locale: page.lang === "es" ? "es_US" : "en_US", title: page.h1, description: page.description, url: page.path, images: [image] },
    twitter: { card: "summary_large_image", site: "@srockfoundation", title: page.h1, description: page.description, images: [image] },
  };
}
