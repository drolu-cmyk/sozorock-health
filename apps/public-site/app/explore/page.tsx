import { redirect } from "next/navigation";
import { Explore } from "../_site/content/explore";
import { siteMetadata } from "../_site/metadata";
import { SitePage } from "../_site/SitePage";
import { resolveEvidenceCounty } from "../lib/county-resolution";
import { evidenceDatabaseConfigured } from "./evidence-database";

export const metadata = siteMetadata("explore");

type Query = Record<string, string | string[] | undefined>;

export default async function ExplorePage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  if (evidenceDatabaseConfigured()) {
    const text = new URLSearchParams(Object.entries(query).flatMap(([key, value]) => (typeof value === "string" ? [[key, value]] : [])));
    redirect(`/explore/workspace${text.size ? `?${text}` : ""}`);
  }
  // Older links name a city or a ZIP Code. The figures describe whole counties, so open the county it is in.
  const { kind, geoid, county } = query;
  if ((kind === "zip" || kind === "place") && typeof geoid === "string") {
    const found = await resolveEvidenceCounty({ kind, geoid, label: geoid, selectedCountyGeoid: typeof county === "string" ? county : null });
    const home = found.selectedCountyGeoid ?? found.counties[0]?.countyGeoid;
    redirect(home ? `/explore?kind=county&geoid=${home}${found.counties.length > 1 && !found.selectedCountyGeoid ? "&area=shared" : ""}` : "/explore");
  }
  return <SitePage page="explore"><Explore /></SitePage>;
}
