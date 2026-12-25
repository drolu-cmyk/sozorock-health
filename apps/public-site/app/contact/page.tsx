import { Contact } from "../_site/content/contact";
import { siteMetadata } from "../_site/metadata";
import { SitePage } from "../_site/SitePage";

export const dynamic = "force-static";
export const metadata = siteMetadata("contact");

export default function Page() {
  return <SitePage page="contact"><Contact /></SitePage>;
}
