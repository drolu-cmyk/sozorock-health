import { Nondiscrimination } from "../_site/content/nondiscrimination";
import { siteMetadata } from "../_site/metadata";
import { SitePage } from "../_site/SitePage";

export const dynamic = "force-static";
export const metadata = siteMetadata("nondiscrimination");

export default function Page() {
  return <SitePage page="nondiscrimination"><Nondiscrimination /></SitePage>;
}
