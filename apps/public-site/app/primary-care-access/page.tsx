import { Care } from "../_site/content/care";
import { siteMetadata } from "../_site/metadata";
import { SitePage } from "../_site/SitePage";

export const dynamic = "force-static";
export const metadata = siteMetadata("care");

export default function Page() {
  return <SitePage page="care"><Care /></SitePage>;
}
