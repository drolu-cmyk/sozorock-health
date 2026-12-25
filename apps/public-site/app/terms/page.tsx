import { Terms } from "../_site/content/terms";
import { siteMetadata } from "../_site/metadata";
import { SitePage } from "../_site/SitePage";

export const dynamic = "force-static";
export const metadata = siteMetadata("terms");

export default function Page() {
  return <SitePage page="terms"><Terms /></SitePage>;
}
