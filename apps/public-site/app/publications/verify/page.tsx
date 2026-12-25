import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SiteShell } from "../../_site/SitePage";

export const metadata: Metadata = {
  title: { absolute: "Open your report | SozoRock® Health" },
  robots: { index: false, follow: false },
  // The bearer is already in an HttpOnly cookie. Keep cross-site referrers
  // suppressed while allowing native form POSTs to carry their real Origin.
  referrer: "same-origin",
};

/** Links already sent by email keep working. New visitors read every report on the Foundation site, with no sign-up. */
export default async function ConfirmPublicationAccess({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const token = (await searchParams).token?.slice(0, 160) ?? "";
  // Move the bearer out of the page URL at once.
  if (token) redirect(`/api/publications/verify?token=${encodeURIComponent(token)}`);

  const production = process.env.NODE_ENV === "production";
  const hasVerification = (await cookies()).has(production ? "__Host-srh_publication_verify" : "srh_publication_verify");

  return (
    <SiteShell className="p-legal">
      <section className="legal short">
        {hasVerification ? (
          <>
            <h1>Your report is ready to open.</h1>
            <p>Confirm your email address to go to the download.</p>
            <form action="/api/publications/verify" method="post">
              <button className="btn" type="submit">Confirm and continue</button>
            </form>
          </>
        ) : (
          <>
            <h1>This link is no longer active.</h1>
            <p role="alert">You do not need it. Every report is free to read and download on the Foundation site.</p>
            <p><a className="btn" href="https://www.sozorockfoundation.org/publications">Read our reports</a></p>
          </>
        )}
      </section>
    </SiteShell>
  );
}
