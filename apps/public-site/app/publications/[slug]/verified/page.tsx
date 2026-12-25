import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { SiteShell } from "../../../_site/SitePage";
import { PublicationEvent } from "../../../components/PublicationEvent";
import { validatePublicationSession } from "../../../lib/publication-access";
import { getPublication } from "../../../lib/publications";

export const metadata: Metadata = {
  title: { absolute: "Your report is ready | SozoRock® Health" },
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default async function VerifiedPage({ params }: { params: Promise<{ slug: string }> }) {
  const publication = getPublication((await params).slug);
  if (!publication?.assetKey) notFound();

  const production = process.env.NODE_ENV === "production";
  const session = (await cookies()).get(production ? "__Host-srh_publication_access" : "srh_publication_access")?.value;
  if (!session) redirect(`/publications/${publication.slug}/access?session=required`);

  const validated = await validatePublicationSession(session, publication.slug);
  if (!validated) redirect(`/publications/${publication.slug}/access?session=expired`);

  return (
    <SiteShell className="p-legal">
      <PublicationEvent event="publication_opened" slug={publication.slug} />
      <section className="legal short">
        <h1>{publication.shortTitle} is ready.</h1>
        <p><a className="btn" href={`/api/publications/download/${publication.slug}`}>Download the report</a></p>
        <p>Need help? Write to <a href="mailto:contact@sozorockfoundation.org">contact@sozorockfoundation.org</a>.</p>
      </section>
    </SiteShell>
  );
}
