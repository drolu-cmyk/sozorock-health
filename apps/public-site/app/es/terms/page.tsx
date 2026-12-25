import { EsTerms } from "../../_site/content/es-terms";
import { siteMetadata } from "../../_site/metadata";
import { SitePage } from "../../_site/SitePage";

export const metadata = siteMetadata("es-terms");

export default function Page() {
  return <SitePage page="es-terms"><EsTerms /></SitePage>;
}
