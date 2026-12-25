import { sitePages, spanishSite, type SitePageName } from "./pages.ts";

export const origin = "https://health.sozorockfoundation.org";
const organization = {
  "@type": "NGO",
  "@id": "https://www.sozorockfoundation.org/#organization",
  name: "The SozoRock Foundation",
  legalName: "The SozoRock Foundation, Inc.",
  taxID: "39-4736725",
  nonprofitStatus: "https://schema.org/Nonprofit501c3",
  url: "https://www.sozorockfoundation.org/",
  address: { "@type": "PostalAddress", addressLocality: "Albany", addressRegion: "NY", addressCountry: "US" },
};

/** What search engines and AI assistants read about a page. */
export function linkedData(name: SitePageName) {
  const page = sitePages[name];
  const url = origin + (page.path === "/" ? "/" : page.path);
  const language = page.lang === "es" ? "es-US" : "en-US";
  const home = page.lang === "es" && spanishSite ? sitePages.es : sitePages.home;
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      { "@type": "WebSite", "@id": `${origin}/#website`, url: `${origin}/`, name: "SozoRock® Health", publisher: { "@id": organization["@id"] }, inLanguage: ["en-US", "es-US"] },
      { "@type": "WebPage", "@id": `${url}#webpage`, url, name: `${page.title} | SozoRock® Health`, description: page.description, isPartOf: { "@id": `${origin}/#website` }, primaryImageOfPage: `${origin}/social/share.jpg`, inLanguage: language },
      ...(page === home
        ? []
        : [{ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "SozoRock® Health", item: origin + home.path }, { "@type": "ListItem", position: 2, name: page.name ?? page.title, item: url }] }]),
      ...(page.graph ?? []),
      ...(page.faq
        ? [{ "@type": "FAQPage", mainEntity: page.faq.items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") } })) }]
        : []),
    ],
  };
}
