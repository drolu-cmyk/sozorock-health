import type { ReactNode } from "react";
import { otherLanguage, sitePages, spanishSite, type SitePageName } from "./pages";

const FOUNDATION = "https://www.sozorockfoundation.org";
/** Label, address, the page it stands for, and whether it is a quieter link. */
type Item = { label: string; href: string; page?: SitePageName; quiet?: boolean; lang?: "en" | "es" };
type Group = { label: string; items: Item[] };

const to = (page: SitePageName, label: string, quiet = false): Item => ({ label, href: sitePages[page].path, page, quiet });

function groups(page: SitePageName | undefined, spanish: boolean): Group[] {
  const alt = page && otherLanguage(page);
  const other = alt?.path ?? (spanish ? "/" : "/es");
  if (spanish) {
    const home = page === "es" ? "" : "/es";
    return [
      { label: "Recibir atención", items: [{ label: "Health Equity Hubs", href: `${home}#hubs` }, { label: "Health Access Day", href: `${home}#day` }, to("es-care", "Atención primaria")] },
      { label: "Colabore", items: [{ label: "Proveedores", href: `${home}#partner` }, { label: "Escríbanos", href: `${home}#register`, quiet: true }] },
      { label: "Más información", items: [to("explore", "Datos por condado (en inglés)", true), { label: "The SozoRock Foundation (en inglés)", href: FOUNDATION, quiet: true }, { label: "English", href: other, lang: "en" }] },
    ];
  }
  return [
    { label: "Get care", items: [to("hubs", "Health Equity Hubs"), to("day", "Health Access Day"), to("care", "Primary care")] },
    { label: "Work with us", items: [to("providers", "Providers"), to("libraries", "Libraries")] },
    {
      label: "Learn more",
      items: [
        to("insights", "Insights"),
        to("explore", "U.S. county data", true),
        to("data", "About the data", true),
        to("contact", "Contact us", true),
        { label: "The SozoRock Foundation", href: FOUNDATION, quiet: true },
        ...(alt?.lang === "en" ? [{ label: "English", href: other, lang: "en" as const }] : alt || spanishSite ? [{ label: "Español", href: other, lang: "es" as const }] : []),
      ],
    },
  ];
}

/** The menu and the footer show the same links, from one list. */
export function NavLinks({ page, spanish }: { page?: SitePageName; spanish: boolean }) {
  return groups(page, spanish).map((group) => (
    <div className="grp" key={group.label}>
      <p>{group.label}</p>
      {group.items.map((item) => (
        <a key={item.label} href={item.href} className={item.quiet ? "q" : undefined} lang={item.lang} hrefLang={item.lang} aria-current={item.page && item.page === page ? "page" : undefined}>
          {item.label}
        </a>
      ))}
    </div>
  ));
}

export const registerHref = (page: SitePageName | undefined, spanish: boolean) =>
  page && sitePages[page].register ? "#register" : spanish ? "/es#register" : "/#register";

export function Brand(): ReactNode {
  return <>SozoRock<sup>®</sup> Health</>;
}

export function Header({ page, spanish }: { page?: SitePageName; spanish: boolean }) {
  const home = spanish ? "/es" : "/";
  return (
    <header id="top">
      <a className="brand" href={page && sitePages[page].path === home ? "#top" : home} aria-label={`SozoRock Health, ${spanish ? "inicio" : "home"}`}>
        <img src="/site/i/mark.svg" alt="" width="40" height="40" />
        <span><Brand /></span>
      </a>
      <button id="menu" type="button" aria-label={spanish ? "Menú" : "Menu"} aria-expanded="false" aria-controls="nav">
        <span className="x" aria-hidden="true"><i /><i /><i /></span>
      </button>
      <nav id="nav" aria-label={spanish ? "Principal" : "Main"}>
        <NavLinks page={page} spanish={spanish} />
        <a className="btn" href={registerHref(page, spanish)}>{spanish ? "Registrarse" : "Register"}</a>
      </nav>
    </header>
  );
}
