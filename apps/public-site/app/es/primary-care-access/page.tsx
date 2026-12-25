import { EsCare } from "../../_site/content/es-care";
import { siteMetadata } from "../../_site/metadata";
import { SitePage } from "../../_site/SitePage";

export const metadata = siteMetadata("es-care");

export default function Page() {
  return <SitePage page="es-care"><EsCare /></SitePage>;
}
