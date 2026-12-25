import { Hubs } from "../_site/content/hubs";
import { siteMetadata } from "../_site/metadata";
import { SitePage } from "../_site/SitePage";

export const dynamic = "force-static";
export const metadata = siteMetadata("hubs");

export default function Page() {
  return <SitePage page="hubs"><Hubs /></SitePage>;
}
