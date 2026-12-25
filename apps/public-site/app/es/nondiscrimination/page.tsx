import { EsNondiscrimination } from "../../_site/content/es-nondiscrimination";
import { siteMetadata } from "../../_site/metadata";
import { SitePage } from "../../_site/SitePage";

export const metadata = siteMetadata("es-nondiscrimination");

export default function Page() {
  return <SitePage page="es-nondiscrimination"><EsNondiscrimination /></SitePage>;
}
