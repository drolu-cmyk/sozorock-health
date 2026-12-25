import type { ReactNode } from "react";
import "./site.css";
import "./pages.css";
import { Behaviors } from "./Behaviors";
import { CareToday } from "./CareToday";
import { Faq } from "./Faq";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { linkedData } from "./linked-data";
import { sitePages, spanishSite, type SitePageName } from "./pages";
import { RegisterForm } from "./RegisterForm";

/** What every page shares. A page brings only its own sections. */
export function SiteShell({ page, spanish = false, lang, className, children }: { page?: SitePageName; spanish?: boolean; lang?: "es"; className?: string; children: ReactNode }) {
  return (
    <div className={className || undefined} lang={lang && "en"}>
      <link rel="preload" href="/site/f/display.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="preload" href="/site/f/text.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <a className="skip" href="#main">{spanish ? "Ir al contenido" : "Skip to main content"}</a>
      <Header page={page} spanish={spanish} />
      <main id="main" tabIndex={-1} lang={lang}>{children}</main>
      <Footer page={page} spanish={spanish} />
      <Behaviors />
    </div>
  );
}

export function SitePage({ page, children }: { page: SitePageName; children: ReactNode }) {
  const info = sitePages[page];
  const spanish = info.lang === "es" && spanishSite;
  // A Spanish notice inside the English menu and footer says which words are in which language.
  const lang = info.lang === "es" && !spanish ? "es" : undefined;
  return (
    <SiteShell page={page} spanish={spanish} lang={lang} className={info.className}>
      {info.updated ? (
        <section className="legal">
          <h1>{info.title}</h1>
          <p className="upd">{info.updated}</p>
          {children}
        </section>
      ) : children}
      {info.faq ? <Faq {...info.faq} /> : null}
      {info.register ? <RegisterForm {...info.register} spanish={spanish} /> : null}
      {info.register ? <CareToday spanish={spanish} /> : null}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(linkedData(page)).replace(/</g, "\\u003c") }} />
    </SiteShell>
  );
}
