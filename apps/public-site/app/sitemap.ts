import type { MetadataRoute } from "next";
import { sitePages, type SitePageName } from "./_site/pages.ts";

const base = "https://health.sozorockfoundation.org";
const address = (path: string) => (path === "/" ? base : base + path);

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(sitePages).map((page) => {
    const other = page.alt ? sitePages[page.alt as SitePageName] : undefined;
    const [en, es] = page.lang === "en" ? [page, other] : [other, page];
    const home = page.path === "/" || page.path === "/es";
    return {
      url: address(page.path),
      lastModified: new Date("2026-12-25"),
      changeFrequency: page.updated ? "yearly" : "monthly",
      priority: home ? 1 : page.updated ? 0.3 : 0.8,
      ...(en && es ? { alternates: { languages: { en: address(en.path), es: address(es.path) } } } : {}),
    };
  });
}
