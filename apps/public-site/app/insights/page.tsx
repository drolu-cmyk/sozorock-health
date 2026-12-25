import { Insights } from "../_site/content/insights";
import { siteMetadata } from "../_site/metadata";
import { SitePage } from "../_site/SitePage";

export const dynamic = "force-static";
export const metadata = siteMetadata("insights");

export default function Page() {
  return <SitePage page="insights"><Insights /></SitePage>;
}
