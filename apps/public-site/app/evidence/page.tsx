import { Data } from "../_site/content/data";
import { siteMetadata } from "../_site/metadata";
import { SitePage } from "../_site/SitePage";

export const dynamic = "force-static";
export const metadata = siteMetadata("data");

export default function Page() {
  return <SitePage page="data"><Data /></SitePage>;
}
