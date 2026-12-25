import type { Metadata } from "next";
import { SiteShell } from "./_site/SitePage";

export const metadata: Metadata = {
  title: { absolute: "Page not found | SozoRock® Health" },
  description: "This page is not available. Go to the SozoRock® Health homepage or contact us.",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <SiteShell className="p-legal">
      <section className="legal short">
        <h1>We could not find that page.</h1>
        <p>It may have moved, or the address may have changed. You can start again from the homepage, or tell us what you were looking for.</p>
        <p><a className="btn" href="/">Go to the homepage</a></p>
        <p><a href="/contact">Contact us</a></p>
      </section>
    </SiteShell>
  );
}
