import { Home } from "./_site/content/home";
import { siteMetadata } from "./_site/metadata";
import { SitePage } from "./_site/SitePage";

export const dynamic = "force-static";
export const metadata = siteMetadata("home");

export default function Page() {
  return <SitePage page="home"><Home /></SitePage>;
}
