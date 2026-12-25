import { Providers } from "../_site/content/providers";
import { siteMetadata } from "../_site/metadata";
import { SitePage } from "../_site/SitePage";

export const dynamic = "force-static";
export const metadata = siteMetadata("providers");

export default function Page() {
  return <SitePage page="providers"><Providers /></SitePage>;
}
