import { Day } from "../_site/content/day";
import { siteMetadata } from "../_site/metadata";
import { SitePage } from "../_site/SitePage";

export const dynamic = "force-static";
export const metadata = siteMetadata("day");

export default function Page() {
  return <SitePage page="day"><Day /></SitePage>;
}
