import { Privacy } from "../_site/content/privacy";
import { siteMetadata } from "../_site/metadata";
import { SitePage } from "../_site/SitePage";

export const dynamic = "force-static";
export const metadata = siteMetadata("privacy");

export default function Page() {
  return <SitePage page="privacy"><Privacy /></SitePage>;
}
