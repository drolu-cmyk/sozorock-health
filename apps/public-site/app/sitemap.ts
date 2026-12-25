import type { MetadataRoute } from "next";
import { openPages, otherLanguage, sitePages } from "./_site/pages.ts";

const base = "https://health.sozorockfoundation.org";
const address = (path: string) => (path === "/" ? base : base + path);

export default function sitemap(): MetadataRoute.Sitemap {
  return openPages.map((name) => {
    const page = sitePages[name];
    const other = otherLanguage(name);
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
