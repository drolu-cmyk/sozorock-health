import { Accessibility } from "../_site/content/accessibility";
import { siteMetadata } from "../_site/metadata";
import { SitePage } from "../_site/SitePage";

export const dynamic = "force-static";
export const metadata = siteMetadata("accessibility");

export default function Page() {
  return <SitePage page="accessibility"><Accessibility /></SitePage>;
}
