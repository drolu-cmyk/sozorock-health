import { Brand, NavLinks, registerHref } from "./Header";
import type { SitePageName } from "./pages";

const SOCIAL = [
  { name: "YouTube", href: "https://www.youtube.com/@srockfoundation", path: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" },
  { name: "Instagram", href: "https://www.instagram.com/srockfoundation", path: "M7 0h10a7 7 0 0 1 7 7v10a7 7 0 0 1-7 7H7a7 7 0 0 1-7-7V7a7 7 0 0 1 7-7Zm0 2.2A4.8 4.8 0 0 0 2.2 7v10A4.8 4.8 0 0 0 7 21.8h10a4.8 4.8 0 0 0 4.8-4.8V7A4.8 4.8 0 0 0 17 2.2H7ZM12 5.8a6.2 6.2 0 1 1 0 12.4 6.2 6.2 0 0 1 0-12.4ZM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm6.4-3.9a1.45 1.45 0 1 1 0 2.9 1.45 1.45 0 0 1 0-2.9Z" },
  { name: "X", href: "https://x.com/srockfoundation", path: "M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" },
];

const TEXT = {
  en: {
    line: "Care that starts where you live.",
    register: "Register",
    mission: <><Brand /> is the health program of The SozoRock Foundation, a nonprofit in Albany, New York. We work for health equity in all 62 counties.</>,
    charity: "© 2026 The SozoRock Foundation, Inc. A 501(c)(3) public charity, EIN 39-4736725. Contributions are tax deductible.",
    care: <><Brand /> does not provide medical care. All care is delivered by licensed providers. Clinical care in the Primary Care Access Program is delivered by Dr. Michael Purcell, Purcell Integrative Osteopathic Care, and other licensed providers across New York State. People in photos and films are models. The hub room is an illustration.</>,
    legal: [["/privacy", "Privacy Notice"], ["/terms", "Terms of Use"], ["/accessibility", "Accessibility"], ["/nondiscrimination", "Nondiscrimination"]],
  },
  es: {
    line: "La atención empieza donde usted vive.",
    register: "Registrarse",
    mission: <><Brand /> es el programa de salud de The SozoRock Foundation, una organización sin fines de lucro en Albany, Nueva York. Trabajamos por la equidad en salud en los 62 condados.</>,
    charity: "© 2026 The SozoRock Foundation, Inc. Organización benéfica pública 501(c)(3), EIN 39-4736725. Las contribuciones son deducibles de impuestos.",
    care: <><Brand /> no brinda atención médica. Toda la atención la brindan proveedores con licencia. La atención clínica del Programa de Acceso a la Atención Primaria está a cargo del Dr. Michael Purcell, Purcell Integrative Osteopathic Care, y otros proveedores con licencia en el estado de Nueva York. Las personas en las fotos y los videos son modelos.</>,
    legal: [["/es/privacy", "Aviso de privacidad"], ["/es/terms", "Condiciones de uso"], ["/es/accessibility", "Accesibilidad"], ["/es/nondiscrimination", "No discriminación"]],
  },
};

export function Footer({ page, spanish }: { page?: SitePageName; spanish: boolean }) {
  const text = TEXT[spanish ? "es" : "en"];
  return (
    <footer>
      <div className="end">
        <p className="line">{text.line}</p>
        <a className="btn w" href={registerHref(page, spanish)}>{text.register}</a>
      </div>
      <div className="cols">
        <div className="who0">
          <p className="mission">{text.mission}</p>
          <p className="soc">
            {SOCIAL.map((site) => (
              <a key={site.name} href={site.href} aria-label={`The SozoRock Foundation ${spanish ? "en" : "on"} ${site.name}`} rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d={site.path} /></svg>
              </a>
            ))}
          </p>
        </div>
        <nav aria-label={spanish ? "Pie de página" : "Footer"}><NavLinks page={page} spanish={spanish} /></nav>
      </div>
      <div className="base">
        <nav aria-label="Legal">{text.legal.map(([href, label]) => <a key={href} href={href}>{label}</a>)}</nav>
        <p>{text.charity}</p>
        <p>{text.care}</p>
      </div>
    </footer>
  );
}
