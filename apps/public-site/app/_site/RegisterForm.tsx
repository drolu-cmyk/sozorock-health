import { Fragment } from "react";
import { Brand } from "./Header";
import type { SitePageInfo, Want } from "./pages";

const TEXT = {
  en: {
    legend: "I want to",
    wants: {
      visit: "See a provider at a hub",
      day: "Come to a Health Access Day",
      care: "Join the primary care list",
      provider: "See patients through BYOP",
      host: "Offer a room",
      county: "Bring a Health Access Day here",
      partner: "Partner with us",
      ask: "Ask a question",
    },
    need: "Please fill in every box, unless it says optional.",
    name: "Full name",
    email: "Email",
    place: "County or ZIP Code",
    hub: "Preferred hub",
    hubs: ["Library Hub", "Community Hub", "Home Hub", "Not sure yet"],
    phone: "Phone",
    note: "Message (optional)",
    language: "Language you prefer",
    languages: [["English", "English"], ["Spanish", "Spanish"], ["Chinese", "Chinese"], ["Russian", "Russian"], ["Bengali", "Bengali"], ["Haitian Creole", "Haitian Creole"], ["Korean", "Korean"], ["Another language", "Another language"]],
    resident: "I live in New York State and I am 64 or younger.",
    under13: "If you are under 13, please ask a parent or guardian to write to us.",
    agree: " may contact me about this request.",
    use: "We use your details only to answer you. ",
    privacy: ["/privacy", "Read our Privacy Notice"],
    prefer: "Prefer email? ",
    leaveBlank: "Leave this box empty",
  },
  es: {
    legend: "Quiero",
    wants: {
      visit: "Ver a un proveedor en un centro",
      day: "Asistir a un Health Access Day",
      care: "Unirme a la lista de atención primaria",
      provider: "Atender pacientes con BYOP",
      host: "Ofrecer una sala",
      county: "Traer un Health Access Day aquí",
      partner: "Colaborar con ustedes",
      ask: "Hacer una pregunta",
    },
    need: "Llene todos los campos, salvo los opcionales.",
    name: "Nombre completo",
    email: "Correo electrónico",
    place: "Condado o código postal",
    hub: "Centro que prefiere",
    hubs: ["En la biblioteca", "En la comunidad", "En casa", "No sé todavía"],
    phone: "Teléfono",
    note: "Mensaje (opcional)",
    language: "Idioma que prefiere",
    languages: [["Spanish", "Español"], ["English", "Inglés"], ["Another language", "Otro idioma"]],
    resident: "Vivo en el estado de Nueva York y tengo 64 años o menos.",
    under13: "Si tiene menos de 13 años, pida a su madre, padre o tutor que nos escriba.",
    agree: " puede comunicarse conmigo sobre esta solicitud.",
    use: "Usamos sus datos solo para responderle. ",
    privacy: ["/es/privacy", "Lea el aviso de privacidad"],
    prefer: "¿Prefiere el correo electrónico? ",
    leaveBlank: "Deje este campo vacío",
  },
};

const Problem = ({ of }: { of: string }) => <p className="err" id={`e-${of}`} />;

/** One form for every kind of request. It asks for contact details only, never for health or money details. */
export function RegisterForm({ spanish, ...register }: NonNullable<SitePageInfo["register"]> & { spanish: boolean }) {
  const text = TEXT[spanish ? "es" : "en"];
  const [file, alt] = register.image;
  return (
    <section id="register">
      <div>
        <h2>{register.heading.split(/(?<=\.) /).map((line, index) => <Fragment key={line}>{index ? " " : ""}<span className="ln">{line}</span></Fragment>)}</h2>
        <p>{register.text}</p>
        <img src={`/site/i/${file}.webp`} srcSet={`/site/i/${file}-m.webp 720w, /site/i/${file}.webp 1400w`} sizes="(max-width:819px) 0px, 40vw" alt={alt} loading="lazy" width="1400" height="788" />
      </div>
      <form id="form" noValidate method="post" action="/api/contact">
        <fieldset>
          <legend>{text.legend}</legend>
          {(Object.keys(text.wants) as Want[]).map((want) => (
            <label key={want}><input type="radio" name="want" value={want} defaultChecked={want === register.want} /><span>{text.wants[want]}</span></label>
          ))}
        </fieldset>
        <p className="need">{text.need}</p>
        <div className="two">
          <div className="f"><label htmlFor="f-name">{text.name}</label><input id="f-name" name="name" type="text" autoComplete="name" required maxLength={80} aria-describedby="e-name" /><Problem of="name" /></div>
          <div className="f"><label htmlFor="f-email">{text.email}</label><input id="f-email" name="email" type="email" autoComplete="email" required maxLength={120} aria-describedby="e-email" /><Problem of="email" /></div>
        </div>
        <div className="two">
          <div className="f"><label htmlFor="f-place" id="place-l">{text.place}</label><input id="f-place" name="place" type="text" autoComplete="off" required maxLength={60} aria-describedby="e-place" /><Problem of="place" /></div>
          <div className="f">
            <label id="more-l" htmlFor="more-s">{text.hub}</label>
            <select name="more" id="more-s">{text.hubs.map((hub) => <option key={hub}>{hub}</option>)}</select>
            <input type="text" name="more2" id="more-i" maxLength={120} aria-describedby="e-more2" hidden />
            <Problem of="more2" />
          </div>
        </div>
        <div className="f" id="tel" hidden><label htmlFor="f-phone">{text.phone}</label><input id="f-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} aria-describedby="e-phone" /><Problem of="phone" /></div>
        <div className="f" id="note"><label htmlFor="f-note" id="note-l">{text.note}</label><textarea id="f-note" name="note" rows={3} maxLength={1500} aria-describedby="e-note" /><Problem of="note" /></div>
        <div className="f"><label htmlFor="f-lang">{text.language}</label><select name="lang" id="f-lang">{text.languages.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></div>
        <div hidden aria-hidden="true"><label htmlFor="f-website">{text.leaveBlank}</label><input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" /></div>
        <div className="agree">
          <div id="res" hidden>
            <label className="ok"><input type="checkbox" name="res" id="f-res" aria-describedby="e-res" /><span>{text.resident}</span></label>
            <Problem of="res" />
            <p>{text.under13}</p>
          </div>
          <label className="ok"><input type="checkbox" name="ok" id="f-ok" required aria-describedby="e-ok" /><span><Brand />{text.agree}</span></label>
          <Problem of="ok" />
          <p>{text.use}<a href={text.privacy[0]}>{text.privacy[1]}</a></p>
        </div>
        <button className="btn" type="submit">{register.button}</button>
        <p className="msg" id="msg" role="status" />
        <p className="mail">{text.prefer}<a href="mailto:contact@sozorockfoundation.org">contact@sozorockfoundation.org</a></p>
      </form>
    </section>
  );
}
