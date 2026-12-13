import type { ReactNode } from "react";
import type { Metadata } from "next";
import { healthMetadata } from "../lib/health-metadata";
import { NEW_YORK_COUNTIES } from "../lib/program-interest";
import { Activate } from "./activate";
import content from "./content.json";
import "./design.css";

type Language = keyof typeof content;
type Copy = typeof content.en;
type Section = { title: string; body: string; action: string };

export function designMetadata(language: Language): Metadata {
  const es = language === "es";
  const path = es ? "/es/design" : "/design";
  return {
    ...healthMetadata(
      es ? "Diseño y acceso a la salud" : "Health access design system",
      es ? "Ejemplos de tipografía, datos, controles y formularios de SozoRock Health." :
        "Explore SozoRock Health typography, sourced county data, interactive controls and accessible forms.",
      path, { noindex: true, spanish: es }
    ),
    robots: { index: false, follow: false },
    alternates: { canonical: path, languages: { "en-US": "/design", "es-US": "/es/design" } },
    icons: { icon: "/icon.png", apple: "/apple-icon.png" },
  };
}

export function Action({ href, children, secondary = false }: {
  href: string; children: ReactNode; secondary?: boolean;
}) {
  return <a className={secondary ? "sr-secondary" : "sr-action"} href={href}>
    <span>{children}</span>{!secondary && <span className="sr-end" aria-hidden="true">›</span>}
  </a>;
}

function Mark({ es }: { es: boolean }) {
  return <a className="sr-mark" href={es ? "/es" : "/"}>
    <strong>SozoRock<sup>®</sup></strong> Health
  </a>;
}

function Navigation({ es }: { es: boolean }) {
  return <nav aria-label={es ? "Principal" : "Main"}>
    <a href="#options">{es ? "Programas" : "Our work"}</a>
    <a href="#county">{es ? "Datos del condado" : "County data"}</a>
    <a href="#evidence">{es ? "Estudios" : "Research"}</a>
    <a href="/contact">{es ? "Contacto" : "Contact"}</a>
    <a href={es ? "/design" : "/es/design"} hrefLang={es ? "en" : "es"} lang={es ? "en" : "es"}>
      {es ? "English" : "Español"}
    </a>
  </nav>;
}

function Header({ es }: { es: boolean }) {
  return <header className="sr-wrap sr-head">
    <Mark es={es} />
    <div className="sr-wide"><Navigation es={es} /></div>
    <details className="sr-menu">
      <summary>{es ? "Menú" : "Menu"}</summary>
      <Navigation es={es} />
    </details>
  </header>;
}

export function Hero({ copy, es, children }: { copy: Copy["hero"]; es: boolean; children: ReactNode }) {
  return <section className="sr-hero sr-dark" aria-labelledby="hero-title">
    <Header es={es} />
    <div className="sr-wrap sr-grid sr-stage">
      <div className="sr-intro">
        <h1 id="hero-title">{copy.title}</h1>
        <p className="sr-lead">{copy.lead}</p>
        <div className="sr-actions">
          <Action href="#options">{copy.action}</Action>
          {copy.secondary && <Action href="#teams" secondary>{copy.secondary}</Action>}
        </div>
      </div>
      {children}
    </div>
  </section>;
}

const hrsa = "https://data.hrsa.gov/data/download?data=HSCD";
const census = "https://www.census.gov/geographies/mapping-files/2025/geo/carto-boundary-file.html";

function CountyMap({ copy, es }: { copy: Copy["county"]; es: boolean }) {
  return <figure className="sr-art" data-motion="country">
    <div className="sr-drawing">
      <canvas width="1480" height="1240" aria-hidden="true" hidden />
      <strong data-fallback>{es ? "El condado de Hamilton, en el estado de Nueva York, tiene escasez de atención primaria." :
        "HRSA lists all of Hamilton County, New York State, as a primary care shortage area."}</strong>
    </div>
    <figcaption>
      <strong data-overview="">{copy.heading}</strong>
      <strong data-focus="" hidden>{copy.highlight}</strong>
      <div className="sr-legend">
        {[3, 2, 1, 0].map(i => <span key={i} data-key={i}>{copy.legend[i]}</span>)}
      </div>
      <a href="#county">{copy.credit}</a>
    </figcaption>
    <MotionButton es={es} />
  </figure>;
}

export function CountyPanel({ copy, panel, es }: {
  copy: Copy["county"]; panel: Section; es: boolean;
}) {
  return <section className="sr-field sr-dark" id="county">
    <div className="sr-wrap sr-grid">
      <div className="sr-left">
        <h2>{panel.title}</h2><p>{panel.body}</p>
        <p>{es ? "La plataforma reunirá datos sin identificación personal de los Health Equity Hubs y de Health Access Day para que los condados anticipen necesidades, detecten carencias y coordinen la atención." :
          "De-identified data from Health Equity Hubs and Health Access Day will help counties forecast needs, find gaps and coordinate care."}</p>
        <Action href="https://cbcap.sozorockfoundation.org/">{panel.action}</Action>
      </div>
      <div className="sr-right">
        <h3>{copy.title}</h3>
        <div data-lookup="" hidden>
          <label>{copy.hint}<input type="search" autoComplete="off" /></label>
          <label><span data-select-label="">{copy.empty}</span><select autoComplete="off" /></label>
          <output aria-live="polite" />
          <span data-empty="" hidden>{copy.noResults}</span>
        </div>
        <p>{copy.other}</p>
        <details>
          <summary>{es ? "Ver el desglose nacional" : "View the national breakdown"}</summary>
          <table>
            <caption>{copy.heading}</caption>
            <thead><tr><th scope="col">{es ? "Tipo" : "Designation"}</th><th scope="col">{copy.col}</th></tr></thead>
            <tbody>{copy.legend.map((label, i) => <tr key={label}>
              <th scope="row"><span data-legend="">{label}</span></th>
              <td>{copy.counts[i].toLocaleString(es ? "es-US" : "en-US")}</td>
            </tr>)}</tbody>
          </table>
          <p>{copy.scope}</p>
        </details>
        <small><a href={hrsa}>{copy.credit}</a><br /><a href={census}>{copy.boundary}</a></small>
      </div>
    </div>
  </section>;
}

function MotionButton({ es }: { es: boolean }) {
  return <button type="button" className="sr-motion" data-play="" hidden
    data-pause={es ? "Pausar" : "Pause"} data-start={es ? "Ver movimiento" : "Play motion"}>
    {es ? "Ver movimiento" : "Play motion"}
  </button>;
}

export function Stat({ copy, source }: { copy: Copy["stat"]; source: string }) {
  return <div className="sr-left">
    <h2>{copy.title}</h2>
    <strong className="sr-stat">{copy.value}</strong>
    <p>{copy.meaning}</p>
    <small><a href={source}>{copy.source}</a></small>
  </div>;
}

export function DataExhibit({ copy, source, es }: {
  copy: Copy["chart"]; source: string; es: boolean;
}) {
  return <figure className="sr-right">
    <h2>{copy.title}</h2>
    <p>{copy.unit}</p>
    <div className="sr-bars" aria-hidden="true">
      {copy.rows.map(([label, value]) => <div key={label} className="sr-bar">
        <span>{label}</span><strong>{value}%</strong>
        <progress max="100" value={Number(value)} />
      </div>)}
    </div>
    <figcaption>
      <small><a href={source}>{copy.source}</a></small>
      <details>
        <summary>{es ? "Ver datos y límites" : "View data and limits"}</summary>
        <table><caption>{copy.unit}</caption>
          <thead><tr><th scope="col">{es ? "Grupo" : "Group"}</th><th scope="col">{es ? "Porcentaje" : "Share"}</th></tr></thead>
          <tbody>{copy.rows.map(([label, value]) =>
            <tr key={label}><th scope="row">{label}</th><td>{value}%</td></tr>)}</tbody>
        </table>
        <p>{copy.limits}</p>
      </details>
    </figcaption>
  </figure>;
}

export function PromiseAndQuote({ quote, privacy }: Pick<Copy, "quote" | "privacy">) {
  return <section className="sr-field sr-blue sr-dark">
    <div className="sr-wrap sr-grid">
      <div className="sr-left">
        <h2 className="sr-feature">{privacy.title}</h2>
      </div>
      <div className="sr-right">
        <blockquote>{quote.text}</blockquote>
        <p>{privacy.body}</p>
        <small>{quote.credit}</small>
      </div>
    </div>
  </section>;
}

export function FilmPlayer({ film, sequence, es }: Pick<Copy, "film" | "sequence"> & { es: boolean }) {
  return <div className="sr-player" data-player="">
    <div className="sr-film sr-dark" aria-hidden="true">
      <canvas width="1110" height="930" hidden />
      <strong data-frame="">{sequence.steps[0].title}</strong>
      <span data-caption="">{sequence.steps[0].body}</span>
    </div>
    <div className="sr-controls" hidden>
      <button type="button" data-run="" data-start={es ? "Reproducir" : "Play"}
        data-pause={es ? "Pausar" : "Pause"} data-replay={es ? "Repetir" : "Replay"}>
        {es ? "Reproducir" : "Play"}
      </button>
      <input type="range" min="0" max="1200" defaultValue="0" aria-label={es ? "Posición" : "Playback position"} />
      <button type="button" data-cc="" aria-pressed="true">{es ? "Subtítulos" : "Captions"}</button>
    </div>
    <details>
      <summary>{es ? "Leer la transcripción" : "Read the transcript"}</summary>
      <h3>{film.title}</h3>
      {sequence.steps.map(step => <p key={step.title}><strong>{step.title}.</strong> {step.body}</p>)}
    </details>
  </div>;
}

export function Process({ film, sequence, es }: Pick<Copy, "film" | "sequence"> & { es: boolean }) {
  return <section className="sr-field" id="options" data-sequence="">
    <div className="sr-wrap sr-grid">
      <div className="sr-left">
        <h2>{sequence.title}</h2>
        <p>{film.summary}</p>
        <div className="sr-sequence">
          {sequence.steps.map((step, i) => <div key={step.title} data-step="">
            <h3><button type="button" disabled aria-pressed={i === 0}>{step.title}</button></h3>
            <p>{step.body}</p>
          </div>)}
        </div>
      </div>
      <FilmPlayer film={film} sequence={sequence} es={es} />
    </div>
  </section>;
}

export function Offer({ copy, href, children }: { copy: Section; href: string; children?: ReactNode }) {
  return <div>
    <h2>{copy.title}</h2><p>{copy.body}</p>
    {children}
    <Action href={href}>{copy.action}</Action>
  </div>;
}

export function Person({ copy }: { copy: Copy["person"] }) {
  return <div className="sr-right">
    <h2>{copy.name}</h2>
    <strong className="sr-role">{copy.role}</strong>
    <p>{copy.body}</p>
  </div>;
}

export function InterestPreview({ form, es, children }: Pick<Copy, "form"> & { es: boolean; children: ReactNode }) {
  // The gallery has no form owner, field names, submission action or personal data.
  return <section id="interest" className="sr-field sr-tint">
    <div className="sr-wrap sr-grid">
      <div className="sr-left">
        <h2 id="sample-title">{form.title}</h2>
        <p>{form.body}</p>
        <p><strong>{es ? "Ejemplo de formulario. No escriba datos personales. No se envía ni se guarda nada." :
          "Form preview. Leave out personal details. Nothing is sent or saved."}</strong></p>
        <details><summary>{es ? "Ver mensajes de ejemplo" : "Preview response messages"}</summary>
          <p><strong>{es ? "Confirmación" : "Confirmation"}</strong></p><p>{form.receipt}</p>
          <p><strong>{es ? "Reintento" : "Retry"}</strong></p><p>{form.retry}</p>
          <p><strong>{es ? "En pausa" : "Unavailable"}</strong></p><p>{form.closed}</p>
        </details>
      </div>
      <div className="sr-right sr-example" role="group" aria-labelledby="sample-title">
        {children}
        <label className="sr-check"><input type="checkbox" autoComplete="off" />{form.consent}</label>
        <input type="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <button type="button" className="sr-action" disabled>{form.action}<span className="sr-end" aria-hidden="true">›</span></button>
      </div>
    </div>
  </section>;
}

function HealthFields({ form, es, credit }: Pick<Copy, "form"> & { es: boolean; credit: string }) {
  const choices = es ? ["Correo electrónico", "Llamada", "Mensaje de texto"] : ["Email", "Phone call", "Text"];
  return <>
    <label>{form.labels[0]}<input type="text" autoComplete="off" readOnly /></label>
    <label>{form.labels[1]}<input type="text" autoComplete="off" readOnly /></label>
    <label>{form.labels[2]}
      <select autoComplete="off" defaultValue="">
        <option value="" disabled>{es ? "Elija su condado" : "Choose a county"}</option>
        {NEW_YORK_COUNTIES.map(name => <option key={name}>{name}</option>)}
      </select>
    </label>
    <label>{form.labels[3]}<select autoComplete="off">{choices.map(c => <option key={c}>{c}</option>)}</select></label>
    <label>{form.labels[4]}<input type="text" autoComplete="off" readOnly /></label>
    <label className="sr-check"><input type="checkbox" autoComplete="off" />{form.resident}</label>
    <label className="sr-check"><input type="checkbox" autoComplete="off" />{form.age}</label>
    <small>{credit}</small>
  </>;
}

function DesignLanguage({ es }: { es: boolean }) {
  const colors = es ? ["Cobalto", "Azul marino", "Azul claro", "Blanco"] : ["Cobalt", "Navy ink", "Light blue", "White"];
  const samples = es ? ["Texto destacado", "Título de página", "Título de sección", "Subtítulo", "Introducción", "Texto principal", "Fuente"] :
    ["Display", "Page title", "Section title", "Subheading", "Introduction", "Body text", "Source"];
  return <section id="type" className="sr-field">
    <div className="sr-wrap sr-grid">
      <div className="sr-left">
        <h2>{es ? "Color y tipografía" : "Color and type"}</h2>
        <p>Instrument Sans</p>
        <div className="sr-palette">
          {["#0644AD", "#071D3B", "#EFF5FF", "#FFFFFF"].map((value, i) =>
            <span key={value}>{colors[i]}<b>{value}</b></span>)}
        </div>
      </div>
      <div className="sr-right sr-specimen">
        {samples.map((sample, i) => <span key={sample} data-size={i}>{sample}</span>)}
      </div>
    </div>
  </section>;
}

export function Footer({ copy, es }: { copy: Copy["footer"]; es: boolean }) {
  return <footer className="sr-dark sr-field">
    <div className="sr-wrap sr-grid">
      <div className="sr-left">
        <Mark es={es} /><p>{copy.boundary}</p><small>{copy.update}</small>
      </div>
      <div className="sr-right">
        <nav aria-label={es ? "Información legal" : "Legal"}>
          <a href={es ? "/es/privacy" : "/privacy"}>{es ? "Privacidad" : "Privacy"}</a>
          <a href={es ? "/es/terms" : "/terms"}>{es ? "Términos" : "Terms"}</a>
          <a href={es ? "/es/accessibility" : "/accessibility"}>{es ? "Accesibilidad" : "Accessibility"}</a>
        </nav>
        <Action href="#main">{es ? "Volver al inicio" : "Back to the top"}</Action>
      </div>
    </div>
  </footer>;
}

export function DesignPage({ language }: { language: Language }) {
  const es = language === "es";
  const c = content[language];
  const program = es ? "/es/primary-care-access" : "/primary-care-access";
  const dataSource = "https://data.hrsa.gov/Default/GenerateHPSAQuarterlyReport";
  return <div className="sr-kit" lang={language}>
    <a className="skip-link" href="#main">{es ? "Ir al contenido" : "Skip to content"}</a>
    <main id="main" tabIndex={-1}>
      <Hero copy={c.hero} es={es}>
        <CountyMap copy={c.county} es={es} />
      </Hero>
      <nav className="sr-wrap sr-index" aria-label={es ? "Diseño" : "Design"}>
        <a href="#options">{es ? "Secuencia y video" : "Sequence and film"}</a>
        <a href="#teams">{es ? "Programas y eventos" : "Programs and events"}</a>
        <a href="#evidence">{es ? "Datos y fuentes" : "Data and sources"}</a>
        <a href="#interest">{es ? "Formulario" : "Form"}</a>
        <a href="#type">{es ? "Color y tipografía" : "Color and type"}</a>
      </nav>
      <Process sequence={c.sequence} film={c.film} es={es} />
      <PromiseAndQuote quote={c.quote} privacy={c.privacy} />
      <section className="sr-field sr-tint" id="teams">
        <div className="sr-wrap sr-grid sr-pair">
          <Offer copy={c.event} href="/contact" />
          <Offer copy={c.offer} href="/contact" />
        </div>
      </section>
      <section className="sr-field" id="evidence">
        <div className="sr-wrap sr-grid">
          <Stat copy={c.stat} source={program} />
          <DataExhibit copy={c.chart} es={es} source={dataSource} />
        </div>
      </section>
      <CountyPanel copy={c.county} panel={c.panel} es={es} />
      <section className="sr-field">
        <div className="sr-wrap sr-grid sr-pair">
          <Offer copy={c.band} href={program} />
          <Person copy={c.person} />
        </div>
      </section>
      <InterestPreview form={c.form} es={es}>
        <HealthFields form={c.form} es={es} credit={c.stat.source} />
      </InterestPreview>
      <DesignLanguage es={es} />
    </main>
    <Footer copy={c.footer} es={es} />
    <Activate />
  </div>;
}
