import { EsAccessibility } from "../../_site/content/es-accessibility";
import { siteMetadata } from "../../_site/metadata";
import { SitePage } from "../../_site/SitePage";

export const metadata = siteMetadata("es-accessibility");

export default function Page() {
  return <SitePage page="es-accessibility"><EsAccessibility /></SitePage>;
}
