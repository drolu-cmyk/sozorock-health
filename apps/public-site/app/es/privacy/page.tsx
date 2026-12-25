import { EsPrivacy } from "../../_site/content/es-privacy";
import { siteMetadata } from "../../_site/metadata";
import { SitePage } from "../../_site/SitePage";

export const metadata = siteMetadata("es-privacy");

export default function Page() {
  return <SitePage page="es-privacy"><EsPrivacy /></SitePage>;
}
