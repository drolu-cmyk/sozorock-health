import { Es } from "../_site/content/es";
import { siteMetadata } from "../_site/metadata";
import { SitePage } from "../_site/SitePage";

export const metadata = siteMetadata("es");

export default function Page() {
  return <SitePage page="es"><Es /></SitePage>;
}
