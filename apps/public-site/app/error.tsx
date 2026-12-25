"use client";
import { SiteShell } from "./_site/SitePage";

export default function PageError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <SiteShell className="p-legal">
      <section className="legal short">
        <h1>This page did not load.</h1>
        <p>Please try again. If it still does not load, write to <a href="mailto:contact@sozorockfoundation.org">contact@sozorockfoundation.org</a>.</p>
        <p><button className="btn" type="button" onClick={reset}>Try again</button></p>
      </section>
    </SiteShell>
  );
}
