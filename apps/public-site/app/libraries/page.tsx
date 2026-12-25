import { Libraries } from "../_site/content/libraries";
import { siteMetadata } from "../_site/metadata";
import { SitePage } from "../_site/SitePage";

export const dynamic = "force-static";
export const metadata = siteMetadata("libraries");

export default function Page() {
  return <SitePage page="libraries"><Libraries /></SitePage>;
}
